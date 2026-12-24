@echo off
chcp 65001 >nul
setlocal EnableExtensions

rem 所有路径均相对本脚本目录（%~dp0）解析，不写任何本机绝对路径
set "EXCEL_ROOT=%~dp0"
for %%I in ("%EXCEL_ROOT%..") do set "REPO_ROOT=%%~fI"
set "LUBAN_CONF=%EXCEL_ROOT%luban.conf"

if "%LUBAN_DLL%"=="" (
    set "LUBAN_DLL=%EXCEL_ROOT%Tools\Luban\Luban.dll"
)

set "SERVER_DATA_OUT=%REPO_ROOT%\server\Common\Resources\config\json"
set "SERVER_CODE_OUT=%REPO_ROOT%\server\Common\Cfg\Gen"
set "CLIENT_DATA_OUT=%REPO_ROOT%\client_vue\src\config\json"
set "CLIENT_CODE_OUT=%REPO_ROOT%\client_vue\src\config\gen"

if not exist "%LUBAN_DLL%" (
    echo [ERROR] 未找到 Luban.dll: "%LUBAN_DLL%"
    echo         请将 Luban 放置于 excel\Tools\Luban\Luban.dll，或通过环境变量 LUBAN_DLL 指定路径
    exit /b 1
)

if not exist "%SERVER_DATA_OUT%" mkdir "%SERVER_DATA_OUT%"
if exist "%SERVER_CODE_OUT%" rmdir /s /q "%SERVER_CODE_OUT%"
mkdir "%SERVER_CODE_OUT%"
if not exist "%CLIENT_DATA_OUT%" mkdir "%CLIENT_DATA_OUT%"
if not exist "%CLIENT_CODE_OUT%" mkdir "%CLIENT_CODE_OUT%"

set "USE_DOCKER=0"
where dotnet >nul 2>&1
if errorlevel 1 (
    set "USE_DOCKER=1"
) else (
    dotnet --list-runtimes 2>nul | findstr /C:"Microsoft.NETCore.App 8." >nul 2>&1
    if errorlevel 1 set "USE_DOCKER=1"
)

if "%USE_DOCKER%"=="0" (
    pushd "%EXCEL_ROOT%"
    echo [Luban] 1/2 正在使用本机 .NET 8 导出服务端 JSON 数据与 C# 配置代码（server/Common/Cfg/Gen）...
    dotnet "%LUBAN_DLL%" ^
        -t server ^
        -c cs-dotnet-json ^
        -d json ^
        --conf "%LUBAN_CONF%" ^
        -x outputDataDir="%SERVER_DATA_OUT%" ^
        -x outputCodeDir="%SERVER_CODE_OUT%"
    if errorlevel 1 (
        echo [ERROR] 服务端配置导出失败
        popd
        exit /b 1
    )

    echo [Luban] 2/2 正在使用本机 .NET 8 导出 Vue 前端 JSON 数据与 TypeScript 代码...
    dotnet "%LUBAN_DLL%" ^
        -t client ^
        -c typescript-json ^
        -d json ^
        --conf "%LUBAN_CONF%" ^
        -x outputDataDir="%CLIENT_DATA_OUT%" ^
        -x outputCodeDir="%CLIENT_CODE_OUT%"
    if errorlevel 1 (
        echo [ERROR] Vue 前端配置导出失败
        popd
        exit /b 1
    )
    popd
) else (
    echo [Luban] 本机未检测到 .NET 8 运行时，自动切换至 Docker mcr.microsoft.com/dotnet/aspnet:8.0 执行导出...
    docker run --rm -v "%REPO_ROOT%:/workspace" -w /workspace/excel mcr.microsoft.com/dotnet/aspnet:8.0 ^
        dotnet /workspace/excel/Tools/Luban/Luban.dll ^
        -t server -c cs-dotnet-json -d json --conf /workspace/excel/luban.conf ^
        -x outputDataDir=/workspace/server/Common/Resources/config/json ^
        -x outputCodeDir=/workspace/server/Common/Cfg/Gen
    if errorlevel 1 (
        echo [ERROR] Docker 服务端配置导出失败
        exit /b 1
    )

    docker run --rm -v "%REPO_ROOT%:/workspace" -w /workspace/excel mcr.microsoft.com/dotnet/aspnet:8.0 ^
        dotnet /workspace/excel/Tools/Luban/Luban.dll ^
        -t client -c typescript-json -d json --conf /workspace/excel/luban.conf ^
        -x outputDataDir=/workspace/client_vue/src/config/json ^
        -x outputCodeDir=/workspace/client_vue/src/config/gen
    if errorlevel 1 (
        echo [ERROR] Docker Vue 前端配置导出失败
        exit /b 1
    )
)

echo.
echo [SUCCESS] Luban 配置导出完成！
echo   服务端 JSON : %SERVER_DATA_OUT%
echo   服务端 C#   : %SERVER_CODE_OUT%
echo   Vue JSON    : %CLIENT_DATA_OUT%
echo   Vue TS      : %CLIENT_CODE_OUT%
endlocal
