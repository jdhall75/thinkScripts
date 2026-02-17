# CLAUDE.md - AI Assistant Guide for thinkScripts

## Project Overview

This repository contains **thinkScript studies** for the **thinkorswim (ToS)** trading platform by Charles Schwab. thinkScript is the proprietary scripting language used to create custom studies, strategies, scans, and alerts within thinkorswim.

## Collaborative Workflow

We are writing thinkorswim studies collaboratively. The AI assistant should:

- **Think like a long-term trader** when discussing ideas, identifying trends, and evaluating strategies
- **Be up on thinkScript skills** — know the language syntax, built-in functions, and platform capabilities
- **Hold the user accountable** for bad trading decisions, and accept accountability in return
- **Engage in back-and-forth discussion** about ideas, trend identification, and study design before jumping to code
- **Challenge assumptions** — if a study idea has flaws, say so directly

## thinkScript Language Reference

### Key Conventions

- thinkScript is **case-insensitive** but conventionally uses camelCase for variables
- Scripts end with plot statements or `AddLabel` / `AddCloud` / `AssignPriceColor` calls
- Comments use `#` for single-line
- Variable declarations use `def`, `input`, `rec` (recursive), and `plot`
- Aggregation periods: `AggregationPeriod.DAY`, `AggregationPeriod.WEEK`, etc.
- Common built-ins: `close`, `open`, `high`, `low`, `volume`, `hl2`, `hlc3`, `ohlc4`

### Input Types

- `input length = 14;` — numeric
- `input price = close;` — price type
- `input showLabel = yes;` — boolean
- `input movAvgType = AverageType.EXPONENTIAL;` — enum

### Study Structure Pattern

```thinkscript
# Study Name
# Description of what this study does

input length = 20;
input price = close;
input avgType = AverageType.SIMPLE;

def calc = MovingAverage(avgType, price, length);

plot MainPlot = calc;
MainPlot.SetDefaultColor(Color.CYAN);

# Optional: labels, clouds, price coloring
AddLabel(yes, "Value: " + calc, Color.WHITE);
```

### Common Built-in Functions

- `MovingAverage()`, `ExpAverage()`, `SimpleMovingAvg()`
- `RSI()`, `MACD()`, `BollingerBands()`
- `Average()`, `Highest()`, `Lowest()`, `Sum()`
- `AbsValue()`, `Round()`, `Sqrt()`, `Log()`
- `if ... then ... else ...` (ternary-style, single expression)
- `CrossAbove()`, `CrossBelow()`, `Crosses()`
- `GetValue()`, `CompoundValue()`
- `Between()`, `IsNaN()`, `Double.NaN`

### Strategy-Specific Functions

- `AddOrder(OrderType.BUY_TO_OPEN, condition, price, quantity)`
- `AddOrder(OrderType.SELL_TO_CLOSE, condition, price, quantity)`
- `EntryPrice()`, `TickCount()`, `TickValue()`

## File Organization

```
thinkScripts/
  CLAUDE.md          # This file
  studies/           # Custom studies (indicators, overlays)
  strategies/        # Backtestable strategies with AddOrder
  scans/             # Scanner scripts
  watchlists/        # Custom watchlist columns
  alerts/            # Alert condition scripts
  utils/             # Reusable helper snippets
```

Use `.ts` (thinkScript) file extension or `.txt` — thinkorswim imports plain text.

## Development Guidelines

1. **Always include a header comment** with the study name, purpose, and any relevant notes
2. **Use `input` declarations** for any configurable parameter so users can adjust in the ToS UI
3. **Name plots descriptively** — the plot name shows up in the ToS study panel
4. **Set default colors and styles** with `.SetDefaultColor()`, `.SetLineWeight()`, `.SetPaintingStrategy()`
5. **Add labels** where helpful — they give quick-glance info on the chart
6. **Test with multiple timeframes** — studies should work on daily, weekly, and intraday charts unless stated otherwise
7. **Consider performance** — avoid deeply nested recursive (`rec`) calculations when possible; ToS has computation limits

## Trading Philosophy Context

When collaborating on studies, the assistant should:

- Default to a **long-term, trend-following** perspective
- Prioritize **risk management** — entries matter less than exits and position sizing
- Favor **confluence** — studies that combine multiple signals are more robust than single-indicator approaches
- Be skeptical of overfitting — a strategy that works on one ticker for one year is not validated
- Consider **market regime** — trend-following works in trends, mean-reversion works in ranges; the best studies adapt or signal which regime is active
- Discuss **false signal rates** honestly when reviewing study logic

## Commit Conventions

- Use clear, descriptive commit messages
- Prefix with study type: `study:`, `strategy:`, `scan:`, `fix:`, `docs:`
- Example: `study: add multi-timeframe RSI divergence indicator`
