using Proto;

namespace Room.Modules.Gomoku.Model;

/// <summary>经典 15×15 无禁手五子棋棋盘核心裁判模型</summary>
public sealed class GomokuBoard
{
    public int Size { get; }
    public int[] Cells { get; }
    public int MoveCount { get; private set; }

    private static readonly (int DeltaX, int DeltaY)[] Directions =
    [
        (1, 0),  // 横向
        (0, 1),  // 纵向
        (1, 1),  // 主对角线
        (1, -1)  // 副对角线
    ];

    public GomokuBoard(int size = 15)
    {
        Size = size > 0 ? size : 15;
        Cells = new int[Size * Size];
    }

    public bool IsInBounds(int x, int y)
    {
        return x >= 0 && x < Size && y >= 0 && y < Size;
    }

    public bool IsEmpty(int x, int y)
    {
        return IsInBounds(x, y) && Cells[y * Size + x] == (int)GomokuPieceColor.GomokuPieceNone;
    }

    public bool IsFull
    {
        get
        {
            return MoveCount >= Size * Size;
        }
    }

    /// <summary>落子并返回是否形成五连珠</summary>
    public bool PlaceAndCheckWin(int x, int y, GomokuPieceColor pieceColor)
    {
        var pieceColorValue = (int)pieceColor;
        Cells[y * Size + x] = pieceColorValue;
        MoveCount++;

        foreach (var (deltaX, deltaY) in Directions)
        {
            var lineCount = 1 + CountLine(x, y, deltaX, deltaY, pieceColorValue) + CountLine(x, y, -deltaX, -deltaY, pieceColorValue);
            if (lineCount >= 5)
            {
                return true;
            }
        }
        return false;
    }

    private int CountLine(int startX, int startY, int deltaX, int deltaY, int pieceColorValue)
    {
        var count = 0;
        var currentX = startX + deltaX;
        var currentY = startY + deltaY;
        while (IsInBounds(currentX, currentY) && Cells[currentY * Size + currentX] == pieceColorValue)
        {
            count++;
            currentX += deltaX;
            currentY += deltaY;
        }
        return count;
    }
}
