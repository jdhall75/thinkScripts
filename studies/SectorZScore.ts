# Sector Z-Score Oscillator
# Plots how many standard deviations price is above/below the 200 MA.
# Use on sector ETFs (XLK, XLF, XLE, XLV, XLU, XLI, XLP, XLY, XLC, XLRE, XLB)
# to spot overbought/oversold extremes and "turnings" — moments when a sector
# begins reverting from an extreme reading.
#
# The Z-score line changes color when it rolls over from above +2 SD or
# turns up from below -2 SD, giving a visual cue that a turning may be underway.

input maLength = 200;
input sdLength = 100;
input price = close;
input overboughtLevel = 2.0;
input oversoldLevel = -2.0;

# Core calculation
def ma = Average(price, maLength);
def sd = StDev(price, sdLength);
def zScore = if sd != 0 then (price - ma) / sd else 0;

# Detect direction changes at extremes (turnings)
def priorZ = zScore[1];
def rollingOver = zScore < priorZ and zScore > overboughtLevel;
def turningUp = zScore > priorZ and zScore < oversoldLevel;

# Plot the Z-score line
plot ZScore = zScore;
ZScore.SetLineWeight(2);
ZScore.DefineColor("Rising", Color.GREEN);
ZScore.DefineColor("Falling", Color.RED);
ZScore.DefineColor("RollingOver", Color.YELLOW);
ZScore.DefineColor("TurningUp", Color.YELLOW);
ZScore.AssignValueColor(
    if rollingOver then ZScore.Color("RollingOver")
    else if turningUp then ZScore.Color("TurningUp")
    else if zScore >= priorZ then ZScore.Color("Rising")
    else ZScore.Color("Falling")
);

# Reference lines
plot OverboughtLine = overboughtLevel;
OverboughtLine.SetDefaultColor(Color.RED);
OverboughtLine.SetStyle(Curve.SHORT_DASH);
OverboughtLine.SetLineWeight(1);
OverboughtLine.HideBubble();

plot OversoldLine = oversoldLevel;
OversoldLine.SetDefaultColor(Color.GREEN);
OversoldLine.SetStyle(Curve.SHORT_DASH);
OversoldLine.SetLineWeight(1);
OversoldLine.HideBubble();

plot UpperMid = 1.0;
UpperMid.SetDefaultColor(Color.DARK_GRAY);
UpperMid.SetStyle(Curve.SHORT_DASH);
UpperMid.SetLineWeight(1);
UpperMid.HideBubble();

plot ZeroLine = 0;
ZeroLine.SetDefaultColor(Color.GRAY);
ZeroLine.SetStyle(Curve.FIRM);
ZeroLine.SetLineWeight(1);
ZeroLine.HideBubble();

plot LowerMid = -1.0;
LowerMid.SetDefaultColor(Color.DARK_GRAY);
LowerMid.SetStyle(Curve.SHORT_DASH);
LowerMid.SetLineWeight(1);
LowerMid.HideBubble();

# Shade extreme zones
AddCloud(overboughtLevel, ZScore, Color.DARK_RED, Color.DARK_RED);
AddCloud(ZScore, oversoldLevel, Color.DARK_GREEN, Color.DARK_GREEN);

# Current value label
AddLabel(yes,
    "Z-Score: " + Round(zScore, 2) + " | MA(" + maLength + ") SD(" + sdLength + ")",
    if zScore > overboughtLevel then Color.RED
    else if zScore < oversoldLevel then Color.GREEN
    else Color.WHITE
);
