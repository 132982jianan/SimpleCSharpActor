using Proto;
using Room.Modules.Gomoku.Model;
using Xunit;

namespace Server.Tests;

/// <summary>15×15 五子棋裁判逻辑单元测试（四方向五连、越界与重复落子校验）</summary>
public sealed class GomokuBoardTests
{
    [Theory]
    [InlineData(1, 0)]
    [InlineData(0, 1)]
    [InlineData(1, 1)]
    [InlineData(1, -1)]
    public void PlaceAndCheckWin_AllFourDirections_ShouldWinOnFifthStone(int deltaX, int deltaY)
    {
        var gomokuBoard = new GomokuBoard(15);
        var startX = 5;
        var startY = 5;

        for (var stoneIndex = 0; stoneIndex < 4; stoneIndex++)
        {
            Assert.False(gomokuBoard.PlaceAndCheckWin(startX + stoneIndex * deltaX, startY + stoneIndex * deltaY, GomokuPieceColor.GomokuPieceBlack));
        }
        Assert.True(gomokuBoard.PlaceAndCheckWin(startX + 4 * deltaX, startY + 4 * deltaY, GomokuPieceColor.GomokuPieceBlack));
    }

    [Fact]
    public void BoundsAndOccupancy_ShouldBeValidated()
    {
        var gomokuBoard = new GomokuBoard(15);
        Assert.False(gomokuBoard.IsInBounds(-1, 0));
        Assert.False(gomokuBoard.IsInBounds(15, 0));
        Assert.True(gomokuBoard.IsEmpty(7, 7));

        gomokuBoard.PlaceAndCheckWin(7, 7, GomokuPieceColor.GomokuPieceBlack);
        Assert.False(gomokuBoard.IsEmpty(7, 7));
    }
}
