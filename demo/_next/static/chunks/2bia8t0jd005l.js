(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,16136,3570,89197,e=>{"use strict";e.s(["EXPORT_LANGUAGES",()=>j,"FORMATO_JSON",()=>Z,"avisoDeReferencias",()=>Y,"exportUnavailable",()=>z,"generateCode",()=>Q,"languageMeta",()=>J,"ruleBlockSummary",()=>eL,"suggestedFilename",()=>ei],3570);var t=e.i(3517),r=e.i(69834),o=e.i(81103),i=e.i(83174),a=e.i(39409),s=e.i(61634),n=e.i(18531),l=e.i(84705),d=e.i(8020),h=e.i(59213),c=e.i(6214),u=e.i(62230),f=e.i(28795),p=e.i(59901),b=e.i(86316),m=e.i(10382),g=e.i(79206),y=e.i(68058),_=e.i(46977),w=e.i(17769),k=e.i(23734);let S={M1:"Minute",M2:"Minute2",M3:"Minute3",M4:"Minute4",M5:"Minute5",M6:"Minute6",M7:"Minute7",M8:"Minute8",M9:"Minute9",M10:"Minute10",M15:"Minute15",M20:"Minute20",M30:"Minute30",M45:"Minute45",H1:"Hour",H2:"Hour2",H3:"Hour3",H4:"Hour4",H6:"Hour6",H8:"Hour8",H12:"Hour12",D1:"Daily",W1:"Weekly",MN:"Monthly"};function T(e){let t=e.name.replace(/[^a-zA-Z0-9]/g,"")||"BotFactoryFXStrategy";return`${/^[0-9]/.test(t)?"S":""}${t}_cBot`}let $=new Set(["IS_RISING","IS_FALLING","TURNS_UP","TURNS_DOWN"]);function E(e){let r="CUSTOM"===e.type?`CUSTOM:${e.expression??""}`:`${e.type}_${(0,t.periodoQueSeLee)(e.type,e.period)}`;return`${e.seriesId??"primary"}|${r}`}function v(e,r=""){let o=String((0,t.periodoQueSeLee)(e.type,e.period)).replace("-","n").replace(".","_");return`S_${r}${e.type.toLowerCase().split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join("")}_${o}`}function x(e,t){return"primary"===e?"":`R${t.indexOf(e)}_`}function I(e,t){return"primary"===e?"V":`V_R${t.indexOf(e)}`}function O(e){let t=new Map,r=[],o=new Set,i=0,s=e=>{let t=e.seriesId??"primary";"primary"!==t&&o.add(t)};for(let t of(0,c.bloquesQueLee)(e))for(let e of t.conditions)s(e.left),$.has(e.op)||"indicator"!==e.right.kind||s(e.right.ref);let n=[...o].sort(),l=e=>"primary"===e?void 0:`At_R${n.indexOf(e)}`,d=e=>{let o=e.seriesId??"primary",s=E(e);if(!t.has(s)){if("CUSTOM"===e.type){let n=e.expression??"",h=(0,a.parseCached)(n);if(!h.ok)return void r.push(`\xab${n}\xbb — ${h.error}`);for(let r of(t.set(s,{ref:e,serie:o,alinea:l(o),nombre:`Formula_${++i}`,formula:{fuente:n,ast:h.ast}}),h.leaves))d({type:r.type,period:r.period,barsAgo:r.barsAgo,seriesId:e.seriesId});return}t.set(s,{ref:e,serie:o,alinea:l(o),nombre:v(e,x(o,n))})}};for(let t of(0,c.bloquesQueLee)(e))for(let e of t.conditions)d(e.left),$.has(e.op)||"indicator"!==e.right.kind||d(e.right.ref);return{usos:[...t.values()],formulasRotas:r,otrasSeries:n}}let P=[{nombre:"series",codigo:`        // A series computed bar by bar, in order and once: the value of bar i is
        // worked out only after every bar before it, so recursive studies carry
        // their state forward instead of walking the history again. NaN means
        // "no value", like the engine's null: a condition that reads it is false.
        private abstract class BfxSeries
        {
            private readonly List<double> _values = new List<double>();
            /// <summary>How many values exist now. Past them, NaN, and nothing is stored.</summary>
            public abstract int Count { get; }
            public double this[int i]
            {
                get
                {
                    if (i < 0 || i >= Count) return double.NaN;
                    while (_values.Count <= i) _values.Add(Compute(_values.Count));
                    return _values[i];
                }
            }
            protected abstract double Compute(int i);
        }

        // The CLOSED bars of a series. On the chart the last bar in Bars is the one
        // still forming, and nothing in this robot ever reads it. On another series,
        // a bar is closed if it had closed when the chart's last closed bar did: that is
        // what the backtest reads (resolveSeries), never a bar still forming.
        private sealed class BfxBars
        {
            private readonly Bars _bars;
            private readonly long _minutes;
            private readonly BfxBars _chart;
            public BfxBars(Bars bars, long minutes, BfxBars chart) { _bars = bars; _minutes = minutes; _chart = chart; }
            public int Last { get { return _chart == null ? _bars.Count - 2 : IndexAt(_chart.CloseOf(_chart.Last)); } }
            // When bar i closes (cierreDeVela): its open plus its length; a month, on the 1st of the next.
            public long CloseOf(int i)
            {
                long open = T(i);
                if (_minutes < 40320) return open + _minutes * 60000L;
                DateTime d = new DateTime(621355968000000000L + open * 10000L, DateTimeKind.Utc);
                return (new DateTime(d.Year, d.Month, 1, 0, 0, 0, DateTimeKind.Utc).AddMonths(1).Ticks - 621355968000000000L) / 10000L;
            }
            // The last bar that had closed by time t (milliseconds); -1 if none had.
            public int IndexAt(long t)
            {
                int lo = 0, hi = _bars.Count - 1, best = -1;
                while (lo <= hi)
                {
                    int mid = (lo + hi) / 2;
                    if (CloseOf(mid) <= t) { best = mid; lo = mid + 1; }
                    else hi = mid - 1;
                }
                return best;
            }
            public double O(int i) { return _bars.OpenPrices[i]; }
            public double H(int i) { return _bars.HighPrices[i]; }
            public double L(int i) { return _bars.LowPrices[i]; }
            public double C(int i) { return _bars.ClosePrices[i]; }
            public double V(int i) { return _bars.TickVolumes[i]; }
            // When the bar starts, in milliseconds since 1970: the robot runs in UTC.
            public long T(int i) { return (_bars.OpenTimes[i].Ticks - 621355968000000000L) / 10000L; }
        }

        // One value per closed bar of the chart.
        private abstract class BfxBarSeries : BfxSeries
        {
            protected readonly BfxBars B;
            protected BfxBarSeries(BfxBars b) { B = b; }
            public override int Count { get { return B.Last + 1; } }
        }

        // A value per bar from a function of the bar (the engine's cachedPoint).
        private sealed class BfxPoint : BfxBarSeries
        {
            private readonly Func<int, double> _f;
            public BfxPoint(BfxBars b, Func<int, double> f) : base(b) { _f = f; }
            protected override double Compute(int i) { return _f(i); }
        }`},{nombre:"close",necesita:["series"],codigo:`        private sealed class BfxClose : BfxBarSeries
        {
            public BfxClose(BfxBars b) : base(b) { }
            protected override double Compute(int i) { return B.C(i); }
        }`},{nombre:"sma",necesita:["series"],codigo:`        // MA_BUILDERS.SMA: a running sum, as the engine keeps it.
        private sealed class BfxSma : BfxSeries
        {
            private readonly BfxSeries _src;
            private readonly int _p;
            private double _sum;
            public BfxSma(BfxSeries src, int p) { _src = src; _p = p; }
            public override int Count { get { return _src.Count; } }
            protected override double Compute(int i)
            {
                if (_p < 1) return double.NaN;
                _sum += _src[i];
                if (i >= _p) _sum -= _src[i - _p];
                return i >= _p - 1 ? _sum / _p : double.NaN;
            }
        }`},{nombre:"ema",necesita:["series"],codigo:`        // MA_BUILDERS.EMA: seeded with the mean of the first p values.
        private sealed class BfxEma : BfxSeries
        {
            private readonly BfxSeries _src;
            private readonly int _p;
            private readonly double _k;
            private double _run;
            public BfxEma(BfxSeries src, int p) { _src = src; _p = p; _k = 2.0 / (p + 1); }
            public override int Count { get { return _src.Count; } }
            protected override double Compute(int i)
            {
                if (_p < 1 || i < _p - 1) return double.NaN;
                if (i == _p - 1)
                {
                    double seed = 0;
                    for (int j = 0; j < _p; j++) seed += _src[j];
                    _run = seed / _p;
                    return _run;
                }
                _run = _src[i] * _k + _run * (1 - _k);
                return _run;
            }
        }`},{nombre:"smma",necesita:["series"],codigo:`        // MA_BUILDERS.SMMA: Wilder's smoothing, seeded with the mean of the first p values.
        private sealed class BfxSmma : BfxSeries
        {
            private readonly BfxSeries _src;
            private readonly int _p;
            private double _run;
            public BfxSmma(BfxSeries src, int p) { _src = src; _p = p; }
            public override int Count { get { return _src.Count; } }
            protected override double Compute(int i)
            {
                if (_p < 1 || i < _p - 1) return double.NaN;
                if (i == _p - 1)
                {
                    double seed = 0;
                    for (int j = 0; j < _p; j++) seed += _src[j];
                    _run = seed / _p;
                    return _run;
                }
                _run = (_run * (_p - 1) + _src[i]) / _p;
                return _run;
            }
        }`},{nombre:"lwma",necesita:["series"],codigo:`        // lwma(): weights 1..p over the window.
        private sealed class BfxLwma : BfxSeries
        {
            private readonly BfxSeries _src;
            private readonly int _p;
            public BfxLwma(BfxSeries src, int p) { _src = src; _p = p; }
            public override int Count { get { return _src.Count; } }
            protected override double Compute(int end)
            {
                if (_p < 1 || end < _p - 1) return double.NaN;
                double s = 0, w = 0;
                for (int i = end - _p + 1; i <= end; i++)
                {
                    double weight = i - (end - _p + 1) + 1;
                    s += _src[i] * weight;
                    w += weight;
                }
                return s / w;
            }
        }`},{nombre:"compact",necesita:["series"],codigo:`        // The values of a series that exist, one after another: what the engine
        // passes to a second smoothing (the MACD signal, TRIX, the ADX).
        private sealed class BfxCompact : BfxSeries
        {
            private readonly BfxSeries _src;
            private readonly List<int> _barOf = new List<int>();
            private int _scanned;
            public BfxCompact(BfxSeries src) { _src = src; }
            public override int Count
            {
                get
                {
                    int n = _src.Count;
                    for (; _scanned < n; _scanned++) if (!double.IsNaN(_src[_scanned])) _barOf.Add(_scanned);
                    return _barOf.Count;
                }
            }
            protected override double Compute(int k) { return _src[_barOf[k]]; }
        }`},{nombre:"trueRange",necesita:["series"],codigo:`        // trueRange()
        private static double BfxTrueRange(BfxBars b, int i)
        {
            if (i == 0) return b.H(0) - b.L(0);
            double high = b.H(i), low = b.L(i), prevClose = b.C(i - 1);
            return Math.Max(Math.Max(high - low, Math.Abs(high - prevClose)), Math.Abs(low - prevClose));
        }`},{nombre:"atr",necesita:["trueRange"],codigo:`        // cachedAtr(): the plain mean of the period's true ranges, with a running sum.
        private sealed class BfxAtr : BfxBarSeries
        {
            private readonly int _p;
            private double _sum;
            public BfxAtr(BfxBars b, int p) : base(b) { _p = p; }
            protected override double Compute(int i)
            {
                if (_p < 1) return double.NaN;
                _sum += BfxTrueRange(B, i);
                if (i - _p >= 0) _sum -= BfxTrueRange(B, i - _p);
                return i >= _p ? _sum / _p : double.NaN;
            }
        }`},{nombre:"atrAt",necesita:["trueRange"],codigo:`        // atr(): the same mean, summing its window again (what Keltner reads).
        private static double BfxAtrAt(BfxBars b, int end, int p)
        {
            if (end < p) return double.NaN;
            double sum = 0;
            for (int i = end - p + 1; i <= end; i++) sum += BfxTrueRange(b, i);
            return sum / p;
        }`},{nombre:"rsi",necesita:["smma"],codigo:`        // cachedRsi(): Wilder's RSI. Change k belongs to bar k + 1.
        private sealed class BfxRsi : BfxBarSeries
        {
            private readonly int _p;
            private readonly BfxSeries _up, _down;
            public BfxRsi(BfxBars b, int p) : base(b)
            {
                _p = p;
                _up = new BfxSmma(new BfxChange(b, true), p);
                _down = new BfxSmma(new BfxChange(b, false), p);
            }
            protected override double Compute(int i)
            {
                if (_p < 1 || i < 1) return double.NaN;
                double g = _up[i - 1], l = _down[i - 1];
                if (double.IsNaN(g) || double.IsNaN(l)) return double.NaN;
                return l == 0 ? 100 : 100 - 100 / (1 + g / l);
            }
        }

        // How far each bar closed above (or below) the one before, from bar 1.
        private sealed class BfxChange : BfxSeries
        {
            private readonly BfxBars _b;
            private readonly bool _up;
            public BfxChange(BfxBars b, bool up) { _b = b; _up = up; }
            public override int Count { get { return Math.Max(0, _b.Last); } }
            protected override double Compute(int k)
            {
                double change = _b.C(k + 1) - _b.C(k);
                return _up ? (change > 0 ? change : 0) : (change < 0 ? -change : 0);
            }
        }`},{nombre:"adx",necesita:["smma","compact","trueRange"],codigo:`        // cachedAdx(): Wilder's ADX, the DX smoothed a second time.
        private sealed class BfxAdx : BfxBarSeries
        {
            private readonly int _p;
            private readonly BfxSeries _dx, _adx;
            private int _seen;
            public BfxAdx(BfxBars b, int p) : base(b)
            {
                _p = p;
                _dx = new BfxDx(b, p);
                _adx = new BfxSmma(new BfxCompact(_dx), p);
            }
            protected override double Compute(int i)
            {
                if (_p < 1 || i < 1 || double.IsNaN(_dx[i - 1])) return double.NaN;
                return _adx[_seen++];
            }
        }

        // The DX of each bar from bar 1: element k belongs to bar k + 1.
        private sealed class BfxDx : BfxSeries
        {
            private readonly BfxBars _b;
            private readonly BfxSeries _tr, _plus, _minus;
            public BfxDx(BfxBars b, int p)
            {
                _b = b;
                _tr = new BfxSmma(new BfxMove(b, 0), p);
                _plus = new BfxSmma(new BfxMove(b, 1), p);
                _minus = new BfxSmma(new BfxMove(b, 2), p);
            }
            public override int Count { get { return Math.Max(0, _b.Last); } }
            protected override double Compute(int k)
            {
                double t = _tr[k], a = _plus[k], m = _minus[k];
                if (double.IsNaN(t) || double.IsNaN(a) || double.IsNaN(m)) return double.NaN;
                if (t == 0) return 0;
                double diPlus = (a / t) * 100, diMinus = (m / t) * 100, sum = diPlus + diMinus;
                return sum == 0 ? 0 : (Math.Abs(diPlus - diMinus) / sum) * 100;
            }
        }

        // The true range (0), +DM (1) or -DM (2) of each bar from bar 1.
        private sealed class BfxMove : BfxSeries
        {
            private readonly BfxBars _b;
            private readonly int _which;
            public BfxMove(BfxBars b, int which) { _b = b; _which = which; }
            public override int Count { get { return Math.Max(0, _b.Last); } }
            protected override double Compute(int k)
            {
                int i = k + 1;
                if (_which == 0) return BfxTrueRange(_b, i);
                double up = _b.H(i) - _b.H(i - 1), down = _b.L(i - 1) - _b.L(i);
                if (_which == 1) return up > down && up > 0 ? up : 0;
                return down > up && down > 0 ? down : 0;
            }
        }`},{nombre:"psar",necesita:["series"],codigo:`        // cachedPsar(): Welles Wilder's parabolic SAR, step 0.02 and ceiling 0.2.
        private sealed class BfxPsar : BfxBarSeries
        {
            private bool _rising;
            private double _sar, _ep, _af;
            public BfxPsar(BfxBars b) : base(b) { }
            // The engine computes nothing on fewer than three bars.
            public override int Count { get { return B.Last + 1 >= 3 ? B.Last + 1 : 0; } }
            protected override double Compute(int i)
            {
                if (i == 0) return double.NaN;
                if (i == 1)
                {
                    _rising = B.C(1) >= B.C(0);
                    _sar = _rising ? B.L(0) : B.H(0);
                    _ep = _rising ? B.H(1) : B.L(1);
                    _af = 0.02;
                    return _sar;
                }
                _sar = _sar + _af * (_ep - _sar);
                if (_rising)
                {
                    _sar = Math.Min(Math.Min(_sar, B.L(i - 1)), B.L(i - 2));
                    if (B.L(i) < _sar) { _rising = false; _sar = _ep; _ep = B.L(i); _af = 0.02; }
                    else if (B.H(i) > _ep) { _ep = B.H(i); _af = Math.Min(_af + 0.02, 0.2); }
                }
                else
                {
                    _sar = Math.Max(Math.Max(_sar, B.H(i - 1)), B.H(i - 2));
                    if (B.H(i) > _sar) { _rising = true; _sar = _ep; _ep = B.H(i); _af = 0.02; }
                    else if (B.L(i) < _ep) { _ep = B.L(i); _af = Math.Min(_af + 0.02, 0.2); }
                }
                return _sar;
            }
        }`},{nombre:"stoch",necesita:["series"],codigo:`        // stochasticK(), stochasticD(): %D is the mean of three %K.
        private static double BfxStochK(BfxBars b, int end, int p)
        {
            if (end < p) return double.NaN;
            double hh = double.NegativeInfinity, ll = double.PositiveInfinity;
            for (int i = end - p + 1; i <= end; i++)
            {
                if (b.H(i) > hh) hh = b.H(i);
                if (b.L(i) < ll) ll = b.L(i);
            }
            double range = hh - ll;
            if (range == 0) return 50;
            return ((b.C(end) - ll) / range) * 100;
        }

        private static double BfxStochD(BfxBars b, int end, int p)
        {
            if (end < p + 2) return double.NaN;
            double k1 = BfxStochK(b, end, p), k2 = BfxStochK(b, end - 1, p), k3 = BfxStochK(b, end - 2, p);
            if (double.IsNaN(k1) || double.IsNaN(k2) || double.IsNaN(k3)) return double.NaN;
            return (k1 + k2 + k3) / 3;
        }`},{nombre:"mean",codigo:`        // mean(), standardDeviation(): divided by n, not n - 1.
        private static double BfxMean(double[] a)
        {
            if (a.Length == 0) return 0;
            double s = 0;
            foreach (double v in a) s += v;
            return s / a.Length;
        }

        private static double BfxStd(double[] a)
        {
            if (a.Length < 2) return 0;
            double m = BfxMean(a), s = 0;
            foreach (double v in a) s += (v - m) * (v - m);
            return Math.Sqrt(s / a.Length);
        }

        private static double[] BfxCloses(BfxBars b, int end, int p)
        {
            double[] a = new double[p];
            for (int i = end - p + 1, j = 0; i <= end; i++, j++) a[j] = b.C(i);
            return a;
        }`},{nombre:"cci",necesita:["mean"],codigo:`        // cci()
        private static double BfxCci(BfxBars b, int end, int p)
        {
            if (end < p - 1) return double.NaN;
            double[] tps = new double[p];
            for (int i = end - p + 1, j = 0; i <= end; i++, j++) tps[j] = (b.H(i) + b.L(i) + b.C(i)) / 3;
            double tp = tps[p - 1], m = BfxMean(tps), meanDev = 0;
            foreach (double v in tps) meanDev += Math.Abs(v - m);
            meanDev /= p;
            if (meanDev == 0) return 0;
            return (tp - m) / (0.015 * meanDev);
        }`},{nombre:"williams",codigo:`        // williamsR(): inverted, -100 is oversold and 0 overbought.
        private static double BfxWilliams(BfxBars b, int end, int p)
        {
            if (end < p - 1) return double.NaN;
            double hh = double.NegativeInfinity, ll = double.PositiveInfinity;
            for (int i = end - p + 1; i <= end; i++)
            {
                if (b.H(i) > hh) hh = b.H(i);
                if (b.L(i) < ll) ll = b.L(i);
            }
            double range = hh - ll;
            if (range == 0) return -50;
            return ((hh - b.C(end)) / range) * -100;
        }`},{nombre:"extremo",codigo:`        // extremo(): the highest high or lowest low of the p bars ending at this one.
        private static double BfxHighest(BfxBars b, int end, int p)
        {
            if (end < p - 1) return double.NaN;
            double e = b.H(end);
            for (int k = end - p + 1; k < end; k++) if (b.H(k) > e) e = b.H(k);
            return e;
        }

        private static double BfxLowest(BfxBars b, int end, int p)
        {
            if (end < p - 1) return double.NaN;
            double e = b.L(end);
            for (int k = end - p + 1; k < end; k++) if (b.L(k) < e) e = b.L(k);
            return e;
        }`},{nombre:"demarker",codigo:`        // demarker()
        private static double BfxDeMarker(BfxBars b, int end, int p)
        {
            if (end < p) return double.NaN;
            double up = 0, down = 0;
            for (int i = end - p + 1; i <= end; i++)
            {
                if (i == 0) continue;
                up += Math.Max(0, b.H(i) - b.H(i - 1));
                down += Math.Max(0, b.L(i - 1) - b.L(i));
            }
            if (up + down == 0) return 0.5;
            return up / (up + down);
        }`},{nombre:"mfi",codigo:`        // mfi(): on cTrader's tick volume.
        private static double BfxMfi(BfxBars b, int end, int p)
        {
            if (end < p) return double.NaN;
            double pos = 0, neg = 0;
            for (int i = end - p + 1; i <= end; i++)
            {
                if (i == 0) continue;
                double tp = (b.H(i) + b.L(i) + b.C(i)) / 3;
                double prevTp = (b.H(i - 1) + b.L(i - 1) + b.C(i - 1)) / 3;
                double raw = tp * b.V(i);
                if (tp > prevTp) pos += raw;
                else if (tp < prevTp) neg += raw;
            }
            if (neg == 0) return 100;
            if (pos == 0) return 0;
            double ratio = pos / neg;
            return 100 - 100 / (1 + ratio);
        }`},{nombre:"rvi",codigo:`        // rvi(): body against range, each weighted 1-2-2-1 over four bars.
        private static double BfxRvi(BfxBars b, int end, int p)
        {
            if (p < 1 || end < p + 2) return double.NaN;
            double num = 0, den = 0;
            for (int j = end - p + 1; j <= end; j++)
            {
                num += (b.C(j) - b.O(j)) + 2 * (b.C(j - 1) - b.O(j - 1)) + 2 * (b.C(j - 2) - b.O(j - 2)) + (b.C(j - 3) - b.O(j - 3));
                den += (b.H(j) - b.L(j)) + 2 * (b.H(j - 1) - b.L(j - 1)) + 2 * (b.H(j - 2) - b.L(j - 2)) + (b.H(j - 3) - b.L(j - 3));
            }
            if (den == 0) return 0;
            return num / den;
        }`},{nombre:"roc",codigo:`        // roc()
        private static double BfxRoc(BfxBars b, int end, int p)
        {
            if (end < p) return double.NaN;
            double past = b.C(end - p);
            if (past == 0) return double.NaN;
            return ((b.C(end) - past) / past) * 100;
        }`},{nombre:"macd",necesita:["ema","close","compact"],codigo:`        // cachedMacdLine(): EMA(fast) - EMA(slow) of the close.
        private sealed class BfxMacdLine : BfxBarSeries
        {
            private readonly BfxSeries _fast, _slow;
            public BfxMacdLine(BfxBars b, BfxSeries close, int fast, int slow) : base(b)
            {
                _fast = new BfxEma(close, fast);
                _slow = new BfxEma(close, slow);
            }
            protected override double Compute(int i)
            {
                double f = _fast[i], s = _slow[i];
                return double.IsNaN(f) || double.IsNaN(s) ? double.NaN : f - s;
            }
        }

        // cachedMacdSignal(): the EMA of the line's values, each back on its bar;
        // macdSignalLine() holds it back until bar slow + signal - 1.
        private sealed class BfxMacdSignal : BfxBarSeries
        {
            private readonly BfxSeries _line, _ema;
            private readonly int _from;
            private int _seen;
            public BfxMacdSignal(BfxBars b, BfxSeries line, int slow, int signal) : base(b)
            {
                _line = line;
                _ema = new BfxEma(new BfxCompact(line), signal);
                _from = slow + signal - 1;
            }
            protected override double Compute(int i)
            {
                if (double.IsNaN(_line[i])) return double.NaN;
                double e = _ema[_seen++];
                return i < _from ? double.NaN : e;
            }
        }`},{nombre:"macdHist",necesita:["macd"],codigo:`        // macdHistogram(): the line less its signal, both on the signal's periods.
        private sealed class BfxMacdHist : BfxBarSeries
        {
            private readonly BfxSeries _line, _signal;
            private readonly int _slow;
            public BfxMacdHist(BfxBars b, BfxSeries close, int fast, int slow, int signal) : base(b)
            {
                _line = new BfxMacdLine(b, close, fast, slow);
                _signal = new BfxMacdSignal(b, _line, slow, signal);
                _slow = slow;
            }
            protected override double Compute(int i)
            {
                double sig = _signal[i];
                if (i < _slow - 1) return double.NaN;
                double line = _line[i];
                return double.IsNaN(line) || double.IsNaN(sig) ? double.NaN : line - sig;
            }
        }`},{nombre:"awesome",necesita:["sma"],codigo:`        // cachedAwesome(): SMA(5) - SMA(34) of the median price.
        private sealed class BfxAwesome : BfxBarSeries
        {
            private readonly BfxSeries _fast, _slow;
            public BfxAwesome(BfxBars b) : base(b)
            {
                BfxSeries median = new BfxPoint(b, i => (b.H(i) + b.L(i)) / 2);
                _fast = new BfxSma(median, 5);
                _slow = new BfxSma(median, 34);
            }
            protected override double Compute(int i)
            {
                if (i < 33) return double.NaN;
                double f = _fast[i], s = _slow[i];
                return double.IsNaN(f) || double.IsNaN(s) ? double.NaN : f - s;
            }
        }

        // accelerationDeceleration(): the AO less the mean of its last five.
        private static double BfxAc(BfxSeries ao, int end)
        {
            if (end < 38) return double.NaN;
            double now = ao[end];
            if (double.IsNaN(now)) return double.NaN;
            double sum = 0;
            for (int i = end - 4; i <= end; i++)
            {
                double v = ao[i];
                if (double.IsNaN(v)) return double.NaN;
                sum += v;
            }
            return now - sum / 5;
        }`},{nombre:"trix",necesita:["ema","close","compact"],codigo:`        // cachedTrix(): three chained EMAs, each over the values of the one before;
        // the k-th value of the third belongs to bar k + 3 (p - 1).
        private sealed class BfxTrix : BfxBarSeries
        {
            private readonly int _p;
            private readonly BfxSeries _ema3;
            public BfxTrix(BfxBars b, BfxSeries close, int p) : base(b)
            {
                _p = p;
                BfxSeries ema1 = new BfxCompact(new BfxEma(close, p));
                BfxSeries ema2 = new BfxCompact(new BfxEma(ema1, p));
                _ema3 = new BfxCompact(new BfxEma(ema2, p));
            }
            protected override double Compute(int bar)
            {
                if (_p < 1 || bar < _p * 3) return double.NaN;
                int k = bar - 3 * (_p - 1);
                double prev = _ema3[k - 1], now = _ema3[k];
                if (double.IsNaN(prev) || double.IsNaN(now) || prev == 0) return double.NaN;
                return ((now - prev) / prev) * 100;
            }
        }`},{nombre:"bollinger",necesita:["mean"],codigo:`        // bollingerUpper(), bollingerMiddle(), bollingerLower(), bollingerWidth().
        private static double BfxBollinger(BfxBars b, int end, int p, double dev, int band)
        {
            if (end < p - 1) return double.NaN;
            double[] closes = BfxCloses(b, end, p);
            double m = BfxMean(closes);
            if (band == 0) return m;
            double sd = BfxStd(closes);
            return band > 0 ? m + dev * sd : m - dev * sd;
        }

        private static double BfxBollingerWidth(BfxBars b, int end, int p, double dev)
        {
            double upper = BfxBollinger(b, end, p, dev, 1), middle = BfxBollinger(b, end, p, dev, 0), lower = BfxBollinger(b, end, p, dev, -1);
            if (double.IsNaN(upper) || double.IsNaN(middle) || double.IsNaN(lower) || middle == 0) return double.NaN;
            return (upper - lower) / middle;
        }`},{nombre:"keltner",necesita:["ema","close","atrAt"],codigo:`        // keltnerUpper(), keltnerLower(): the EMA of the close, 1.5 ATR away.
        private sealed class BfxKeltner : BfxBarSeries
        {
            private readonly BfxSeries _ema;
            private readonly int _atr;
            private readonly bool _upper;
            public BfxKeltner(BfxBars b, BfxSeries close, int ema, int atr, bool upper) : base(b)
            {
                _ema = new BfxEma(close, ema);
                _atr = atr;
                _upper = upper;
            }
            protected override double Compute(int i)
            {
                double e = _ema[i], a = BfxAtrAt(B, i, _atr);
                if (double.IsNaN(e) || double.IsNaN(a)) return double.NaN;
                return _upper ? e + 1.5 * a : e - 1.5 * a;
            }
        }`},{nombre:"stddev",necesita:["mean"],codigo:`        // stddev()
        private static double BfxStdDev(BfxBars b, int end, int p)
        {
            if (end < p - 1) return double.NaN;
            return BfxStd(BfxCloses(b, end, p));
        }`},{nombre:"chaikin",codigo:`        // chaikinVolatility(): the ten-bar change of the range's EMA, the EMA seeded
        // inside each window, as the engine does.
        private static double BfxEmaOf(double[] values, int end, int p)
        {
            if (end < p - 1) return double.NaN;
            double k = 2.0 / (p + 1);
            double s = 0;
            for (int i = 0; i < p; i++) s += values[i];
            double v = s / p;
            for (int i = p; i <= end; i++) v = values[i] * k + v * (1 - k);
            return v;
        }

        private static double BfxChaikin(BfxBars b, int end, int p)
        {
            const int lookback = 10;
            if (end < p + lookback) return double.NaN;
            int n = p + lookback;
            double[] hl = new double[n];
            for (int i = end - p - lookback + 1, j = 0; i <= end; i++, j++) hl[j] = b.H(i) - b.L(i);
            double now = BfxEmaOf(hl, n - 1, p), past = BfxEmaOf(hl, n - 1 - lookback, p);
            if (double.IsNaN(now) || double.IsNaN(past) || past == 0) return double.NaN;
            return ((now - past) / past) * 100;
        }`},{nombre:"ichimoku",codigo:`        // midpoint(): (highest + lowest) / 2. Tenkan 9 and Kijun 26 on this bar; the
        // cloud under this bar is the one computed ${l.ICHIMOKU_DESPLAZAMIENTO} bars ago (Senkou A, and
        // Senkou B over 52), as the engine reads it.
        private static double BfxMidpoint(BfxBars b, int end, int p)
        {
            if (end < p - 1) return double.NaN;
            double hh = double.NegativeInfinity, ll = double.PositiveInfinity;
            for (int i = end - p + 1; i <= end; i++)
            {
                if (b.H(i) > hh) hh = b.H(i);
                if (b.L(i) < ll) ll = b.L(i);
            }
            return (hh + ll) / 2;
        }

        private static double BfxSenkouA(BfxBars b, int end)
        {
            int c = end - ${l.ICHIMOKU_DESPLAZAMIENTO};
            double tenkan = BfxMidpoint(b, c, 9), kijun = BfxMidpoint(b, c, 26);
            if (double.IsNaN(tenkan) || double.IsNaN(kijun)) return double.NaN;
            return (tenkan + kijun) / 2;
        }`},{nombre:"dias",codigo:`        // The UTC day of a time in milliseconds, rounded down as the engine does.
        private static long BfxDay(long t)
        {
            return BfxFloorDiv(t, 86400000L);
        }

        private static long BfxFloorDiv(long a, long b)
        {
            return a >= 0 ? a / b : -((-a + b - 1) / b);
        }`},{nombre:"reloj",necesita:["dias"],codigo:`        // horaDeLaVela(), diaDeLaSemanaIso(): the hour (0-23) the bar starts at, and
        // its ISO weekday (1 Monday ... 7 Sunday), both in UTC.
        private static double BfxHour(long t)
        {
            long d = ((t % 86400000L) + 86400000L) % 86400000L;
            return d / 3600000L;
        }

        private static double BfxWeekday(long t)
        {
            return ((((BfxDay(t) + 3) % 7) + 7) % 7) + 1;
        }`},{nombre:"sesion",necesita:["series","dias"],codigo:`        // sessionLevel(): the high (0), low (1), open (2) or close (3) of the
        // PREVIOUS UTC day. Nothing through the first day: there is no previous one.
        private sealed class BfxSession : BfxBarSeries
        {
            private readonly int _which;
            private int _dayStart;
            private bool _hasPrev;
            private double _high, _low, _open, _close;
            public BfxSession(BfxBars b, int which) : base(b) { _which = which; }
            protected override double Compute(int k)
            {
                if (k > 0 && BfxDay(B.T(k)) != BfxDay(B.T(k - 1)))
                {
                    double high = B.H(_dayStart), low = B.L(_dayStart);
                    for (int j = _dayStart; j < k; j++)
                    {
                        if (B.H(j) > high) high = B.H(j);
                        if (B.L(j) < low) low = B.L(j);
                    }
                    _high = high;
                    _low = low;
                    _open = B.O(_dayStart);
                    _close = B.C(k - 1);
                    _hasPrev = true;
                    _dayStart = k;
                }
                if (!_hasPrev) return double.NaN;
                return _which == 0 ? _high : _which == 1 ? _low : _which == 2 ? _open : _close;
            }
        }`},{nombre:"formula",codigo:`        // evaluateExpression(): a product or a quotient that is not finite has no
        // value, and neither does a division by zero or the root of a negative.
        private static double BfxFinite(double v) { return double.IsInfinity(v) ? double.NaN : v; }
        private static double BfxMul(double a, double b) { return BfxFinite(a * b); }
        private static double BfxDiv(double a, double b) { return double.IsNaN(a) || double.IsNaN(b) || b == 0 ? double.NaN : BfxFinite(a / b); }
        private static double BfxSqrt(double a) { return a < 0 ? double.NaN : Math.Sqrt(a); }`},{nombre:"operadores",codigo:`        // A cross is between this bar and the one before; a turn reads three bars.
        // With a missing value every comparison is false, as in the engine.
        private static bool BfxCrossAbove(double leftPrev, double rightPrev, double left, double right) { return leftPrev <= rightPrev && left > right; }
        private static bool BfxCrossBelow(double leftPrev, double rightPrev, double left, double right) { return leftPrev >= rightPrev && left < right; }
        private static bool BfxTurnsUp(double before, double prev, double now) { return prev <= before && now > prev; }
        private static bool BfxTurnsDown(double before, double prev, double now) { return prev >= before && now < prev; }`}],A=new Map(P.map(e=>[e.nombre,e]));function B(e){if("number"!=typeof e||Number.isNaN(e))return"double.NaN";if(e===1/0)return"double.PositiveInfinity";if(e===-1/0)return"double.NegativeInfinity";let t=String(e);return/[.eE]/.test(t)?t:`${t}.0`}let L={precio:(e,t)=>`V.${({open:"O",high:"H",low:"L",close:"C"})[e]}(i${0===t?"":` - ${t}`})`,abs:e=>`Math.Abs(${e})`,max:(e,t)=>`Math.Max(${e}, ${t})`,min:(e,t)=>`Math.Min(${e}, ${t})`,y:"&&",o:"||"};function N(e,t){let r=(e,...t)=>({expr:`new BfxPoint(V, i => ${e})`,piezas:["series",...t]});if((0,u.esPatronDeVela)(e)){let t=(0,u.miraLaAnterior)(e)?"i >= 1 && ":"";return r(`${t}${(0,u.expresionDePatron)(e,L)} ? 1.0 : 0.0`)}switch(e){case"CLOSE":return{expr:"S_Close",piezas:["close"]};case"OPEN":return r("V.O(i)");case"HIGH":return r("V.H(i)");case"LOW":return r("V.L(i)");case"RANGE":return r("V.H(i) - V.L(i)");case"BODY":return r("Math.Abs(V.C(i) - V.O(i))");case"PREV_CLOSE":return r("i < 1 ? double.NaN : V.C(i - 1)");case"SMA":return{expr:`new BfxSma(S_Close, ${t})`,piezas:["sma","close"]};case"EMA":return{expr:`new BfxEma(S_Close, ${t})`,piezas:["ema","close"]};case"SMMA":return{expr:`new BfxSmma(S_Close, ${t})`,piezas:["smma","close"]};case"LWMA":return{expr:`new BfxLwma(S_Close, ${t})`,piezas:["lwma","close"]};case"ADX":return{expr:`new BfxAdx(V, ${t})`,piezas:["adx"]};case"PSAR":return{expr:"new BfxPsar(V)",piezas:["psar"]};case"ICHIMOKU_TENKAN":return r("BfxMidpoint(V, i, 9)","ichimoku");case"ICHIMOKU_KIJUN":return r("BfxMidpoint(V, i, 26)","ichimoku");case"ICHIMOKU_SENKOU_A":return r("BfxSenkouA(V, i)","ichimoku");case"ICHIMOKU_SENKOU_B":return r(`BfxMidpoint(V, i - ${l.ICHIMOKU_DESPLAZAMIENTO}, 52)`,"ichimoku");case"RSI":return{expr:`new BfxRsi(V, ${t})`,piezas:["rsi"]};case"STOCH_K":return r(`BfxStochK(V, i, ${t})`,"stoch");case"STOCH_D":return r(`BfxStochD(V, i, ${t})`,"stoch");case"CCI":return r(`BfxCci(V, i, ${t})`,"cci");case"WILLIAMS_R":return r(`BfxWilliams(V, i, ${t})`,"williams");case"DEMARKER":return r(`BfxDeMarker(V, i, ${t})`,"demarker");case"MFI":return r(`BfxMfi(V, i, ${t})`,"mfi");case"RVI":return r(`BfxRvi(V, i, ${t})`,"rvi");case"ROC":return r(`BfxRoc(V, i, ${t})`,"roc");case"MACD":{let{fast:e,slow:r}=(0,w.unpackMacdPeriod)(t);return{expr:`new BfxMacdLine(V, S_Close, ${e}, ${r})`,piezas:["macd"]}}case"MACD_SIGNAL":{let{fast:e,slow:r,signal:o}=(0,w.unpackMacdSignalPeriod)(t);return{expr:`new BfxMacdSignal(V, new BfxMacdLine(V, S_Close, ${e}, ${r}), ${r}, ${o})`,piezas:["macd"]}}case"MACD_HIST":{let{fast:e,slow:r,signal:o}=(0,w.unpackMacdSignalPeriod)(t);return{expr:`new BfxMacdHist(V, S_Close, ${e}, ${r}, ${o})`,piezas:["macd","macdHist"]}}case"AO":return{expr:"S_Ao",piezas:["awesome"]};case"AC":return r("BfxAc(S_Ao, i)","awesome");case"TRIX":return{expr:`new BfxTrix(V, S_Close, ${t})`,piezas:["trix"]};case"ATR":return{expr:`new BfxAtr(V, ${t})`,piezas:["atr"]};case"STDDEV":return r(`BfxStdDev(V, i, ${t})`,"stddev");case"BB_UPPER":case"BB_MIDDLE":case"BB_LOWER":{let{period:o,dev:i}=(0,w.unpackBollingerPeriod)(t),a="BB_UPPER"===e?1:"BB_LOWER"===e?-1:0;return r(`BfxBollinger(V, i, ${o}, ${B(i)}, ${a})`,"bollinger")}case"BB_WIDTH":{let{period:e,dev:o}=(0,w.unpackBollingerPeriod)(t);return r(`BfxBollingerWidth(V, i, ${e}, ${B(o)})`,"bollinger")}case"KELTNER_UPPER":case"KELTNER_LOWER":{let{emaPeriod:r,atrPeriod:o}=(0,w.unpackKeltnerPeriod)(t);return{expr:`new BfxKeltner(V, S_Close, ${r}, ${o}, ${"KELTNER_UPPER"===e?"true":"false"})`,piezas:["keltner"]}}case"CHAIKIN_VOL":return r(`BfxChaikin(V, i, ${t})`,"chaikin");case"HIGHEST":return r(`BfxHighest(V, i, ${t})`,"extremo");case"LOWEST":return r(`BfxLowest(V, i, ${t})`,"extremo");case"SESSION_HIGH":return{expr:"new BfxSession(V, 0)",piezas:["sesion"]};case"SESSION_LOW":return{expr:"new BfxSession(V, 1)",piezas:["sesion"]};case"SESSION_OPEN":return{expr:"new BfxSession(V, 2)",piezas:["sesion"]};case"SESSION_CLOSE":return{expr:"new BfxSession(V, 3)",piezas:["sesion"]};case"HOUR":return r("BfxHour(V.T(i))","reloj");case"DAY_OF_WEEK":return r("BfxWeekday(V.T(i))","reloj");default:return null}}function M(e,r,o=0,i=!1){if(!Number.isInteger(e.barsAgo)||e.barsAgo<0||(0,t.periodIsBarCount)(e.type)&&!(Number.isInteger(e.period)&&e.period>=1))return"double.NaN";let a=r.get(E(e)),s=e.barsAgo+o,n="primary"===a.serie||i?"i":`${a.alinea}(i)`,l=0===s?n:`${n} - ${s}`;return a.formula?`${a.nombre}(${l})`:`${a.nombre}[${l}]`}function D(e,t,r=0){return"constant"===e.kind?B(e.value):M(e.ref,t,r)}function C(e,t){let r=M(e.left,t),o=M(e.left,t,1),i=M(e.left,t,2);switch(e.op){case"GREATER_THAN":return`${r} > ${D(e.right,t)}`;case"LESS_THAN":return`${r} < ${D(e.right,t)}`;case"GREATER_EQUAL":return`${r} >= ${D(e.right,t)}`;case"LESS_EQUAL":return`${r} <= ${D(e.right,t)}`;case"EQUAL":return`Math.Abs(${r} - ${D(e.right,t)}) < 1e-9`;case"CROSS_ABOVE":return`BfxCrossAbove(${o}, ${D(e.right,t,1)}, ${r}, ${D(e.right,t)})`;case"CROSS_BELOW":return`BfxCrossBelow(${o}, ${D(e.right,t,1)}, ${r}, ${D(e.right,t)})`;case"IS_RISING":return`${r} > ${o}`;case"IS_FALLING":return`${r} < ${o}`;case"TURNS_UP":return`BfxTurnsUp(${i}, ${o}, ${r})`;case"TURNS_DOWN":return`BfxTurnsDown(${i}, ${o}, ${r})`;default:return e.op,"false"}}function R(e,t,r,o){let a=`        // ${r}
        public bool ${t}(int i)
        {`;if(0===e.conditions.length)return`${a}
            return false;
        }`;let s=(e,t,r)=>("NONE"===e?t.map(e=>`!${e}`):t).join(`${r}${"OR"===e?"||":"&&"} `),n=(0,i.escribirPiezas)(e,e=>e.negated?`(!(${C(e,o)}))`:`(${C(e,o)})`,(e,t)=>`(${s(e,t," ")})`);return`${a}
            return ${s(e.op,n,"\n                ")};
        }`}function F(e){if(!S[e.timeframe])return{reason:"cTrader has no chart on the timeframe this strategy trades, so the cBot would decide on bars that were never measured.",detail:e.timeframe};let{usos:t,formulasRotas:r}=O(e),o=[...new Set(t.filter(e=>!e.formula&&!N(e.ref.type,e.ref.period)).map(e=>e.ref.type))];return o.length>0?{reason:"The cTrader cBot computes the indicators itself, ported from the engine, so that it decides exactly what the backtest measured. These are not ported yet, and exporting without them would give a robot trading on a different formula from the one that was judged.",detail:o.join(", ")}:r.length>0?{reason:"A formula of your own will not parse. Fix it in the builder and export again.",detail:r.join("; ")}:e.entry&&"MARKET"!==e.entry.kind&&!(e.entry.offsetPips>=0)?{reason:"The entry order in this strategy is set at a negative distance, on the wrong side of the price. That is not an order that waits: on the next bar it is already passed, and the backtest fills it at that bar's open, as a market entry. Set a distance of zero or more in the builder, or enter at the market, and export again.",detail:`${e.entry.offsetPips} pips`}:null}function U(e){return e.replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g," ")}function H(e){let t='"';for(let r of e){let e=r.codePointAt(0);'"'===r?t+='\\"':"\\"===r?t+="\\\\":e>=32&&e<127?t+=r:e<=65535?t+=`\\u${e.toString(16).padStart(4,"0")}`:t+=`\\U${e.toString(16).padStart(8,"0")}`}return`${t}"`}function W(e,t=76){let r=[],o="";for(let i of U(e).split(/\s+/).filter(Boolean))o&&o.length+1+i.length>t?(r.push(o),o=i):o=o?`${o} ${i}`:i;return o&&r.push(o),r.map(e=>`// ${e}`)}function K(e){return"number"==typeof e&&Number.isFinite(e)&&e>0?e:null}function X(e){return["// BotFactoryFX did not generate this file, and here is why.","//",...e.match(/.{1,74}(\s|$)/g)?.map(e=>`// ${e.trim()}`)??[`// ${e}`],""].join("\n")}let j=[{id:"mql4",label:"MQL4",extension:"mq4",language:"cpp",description:"MetaTrader 4 Expert Advisor. Single file, uses iMA/iRSI/iATR calls. Compatible with any MT4 broker."},{id:"mql5",label:"MQL5",extension:"mq5",language:"cpp",description:"MetaTrader 5 Expert Advisor. Uses indicator handles + CopyBuffer. Compatible with any MT5 broker."},{id:"jforex",label:"Java (JForex)",extension:"java",language:"java",description:"Dukascopy JForex strategy. Implements IStrategy with onBar logic. Compatible with Dukascopy platforms."},{id:"ctrader",label:"C# (cTrader)",extension:"cs",language:"csharp",description:"A cTrader cBot. Like the Python bot it computes the indicators itself, ported from the engine, so it decides what the backtest measured. Compatible with any cTrader broker."},{id:"pine",label:"Pine Script",extension:"pine",language:"javascript",description:"TradingView strategy, Pine v6. Indicators declared once per bar, stops and targets in pips. Runs on whatever chart it is added to."},{id:"python",label:"Python (Hyperliquid)",extension:"py",language:"python",description:"A standalone bot against Hyperliquid. Like the cTrader cBot, and unlike the other four, it leans on no platform's indicator library: it computes them itself, ported from the engine, so it does what the backtest measured. Starts dry and on the test network."},{id:"json",label:"JSON",extension:"json",language:"json",description:"The strategy itself, not a translation of it. The only lossless destination: every rule, threshold and risk setting exactly as the engine holds them. For a backup, for moving a strategy to another machine, or for handing it to somebody who runs BotFactoryFX. No platform reads this one."}],q=["M1","M5","M15","M30","H1","H2","H3","H4","H6","H8","H12","D1","W1","MN"],V={mql4:e=>q.includes(e.timeframe),mql5:e=>q.includes(e.timeframe)||["M2","M3","M4","M6","M10","M12","M20"].includes(e.timeframe),jforex:e=>q.includes(e.timeframe),ctrader:e=>void 0!==S[e.timeframe],pine:e=>q.includes(e.timeframe)||e.minutes<1440,python:e=>q.includes(e.timeframe)||"M3"===e.timeframe};function z(e,t,r={}){if("json"===t)return null;let o=G(e,t,r);if(o)return o;let i=(0,m.sanearParaExportar)(e,r);if(!i.ok)return{reason:i.reason,detail:i.detail};let{strategy:a,referencias:s}=i.saneada,n=eK(a);if(n)return n;if("pine"===t)return function(e,t={}){let r=tQ(e,t);return"reason"in r?r:null}(a,s);if("jforex"===t)return tI(a);if("ctrader"===t)return F(a);if("python"!==t)return null;let l=(0,p.generatePython)(a,null,s);return l.ok?null:{reason:l.reason,detail:l.detail}}function G(e,t,r){if("json"===t)return null;let o=(0,b.impedimentoDeReferencias)(e,r);if(o)return o;let i=(0,b.seriesQueLee)(e,r).filter(e=>!V[t](e));return i.length>0?{reason:b.SIN_ESA_TEMPORALIDAD,detail:i.map(b.detalleDeTemporalidad).join(", ")}:null}function Y(e,t,r){if("json"===t)return null;let o=(0,b.seriesQueLee)(e,r);if(0===o.length)return null;let i=o.filter(e=>e.declaredTimeframe!==e.timeframe),a=["It reads only bars that have closed: on each bar of the chart, the last bar of each of these series that had closed by then, never the one still forming. That is what the backtest did.","Check each symbol name on your platform. Brokers add suffixes and name indices differently, and the file lets you change the name as a setting.","The timeframe of each series is part of the strategy. Do not change it.","python"===t?"Hyperliquid cuts every bar in UTC. If the file you measured came from a broker on its server time (often GMT+2 or GMT+3), its bars of several hours, its days and weeks, and the previous day's session levels were cut at other hours, and the bot reads different bars.":"Daily and weekly bars depend on the clock the data was cut with. If your platform cuts them at its server time and the file you measured was cut in UTC, it reads different bars.","Each series needs enough history of its own for its longest indicator. Until it has it, every condition that reads it counts as false, exactly as it did in the backtest."];i.length>0&&a.push("A series was loaded with a timeframe its bars do not have. The file uses the one the bars have, because that is what was measured.");let s=o.some(e=>["H2","H3","H6","H8","H12"].includes(e.timeframe));switch(t){case"mql4":s&&a.push("MetaTrader 4 keeps no history for H2, H3, H6, H8 or H12. The robot waits without trading until you build it on an offline chart. MetaTrader 5 has these timeframes natively."),a.push("The Strategy Tester does not move other symbols bar by bar with the one it tests. Try it forward on a demo account.");break;case"mql5":a.push("In the Strategy Tester use real ticks or 1-minute OHLC. With open prices only it cannot read a finer timeframe, and other symbols open out of step.");break;case"jforex":a.push("Add every instrument it reads to the Historical Tester, or their data may not be there."),s&&a.push("JForex has no predefined H2, H3, H6, H8 or H12. The file creates them as custom periods, in UTC.");break;case"ctrader":a.push("cTrader's backtester loads each of these symbols from your broker's history: check it has bars for every one on the dates you test.");break;case"pine":a.push("Confirm each ticker and its exchange in the script's inputs. Leave calculation on every tick off.");break;case"python":a.push("Hyperliquid may list the market under another name, or not at all. The bot checks at start and stops if it cannot find it. Its prices are perpetual prices and may differ from the file you measured.")}return{series:o,etiquetaDistinta:i,puntos:a}}function J(e){return j.find(t=>t.id===e)}function Q(e,r,o,i={},a=null,y=null){let $=o??null;if("json"===r)return ee(e,$);let L=G(e,r,i);if(L){let e=`${L.reason} ${L.detail}`.trim();return"python"===r?et(e):er(e)}let D=(0,m.sanearParaExportar)(e,i);if(!D.ok){let e=`${D.reason} ${D.detail}`.trim();return"python"===r?et(e):er(e)}let C=D.saneada.strategy,j=D.saneada.referencias,q=eK(C);if(q){let e=`${q.reason} ${q.detail}`.trim();return"python"===r?et(e):er(e)}switch(r){case"mql4":return function(e,t=null,r={},o=null,i=null){let a=eK(e);return a?er(`${a.reason} ${a.detail}`):eX(()=>(function(e,t,r,o,i=null){let a=eu(e,"mql4",r),s=eA(e.entryLong,"CheckLongEntry",a),n=eA(e.entryShort,"CheckShortEntry",a),l=eA(e.exit,"CheckExit",a),h=e1(o),c=to(e,"mql4",eJ(o),h,a.sesionIntradia,t?.clock??null,te(e,a),eQ(o,h),e0(i));return`//+------------------------------------------------------------------+
//| ${ei(e,"mql4")}
//| Generated by BotFactoryFX — www.botfactoryfx.com
//+------------------------------------------------------------------+
${eo(t)}${eD(e,a,r)}${c.cabecera}#property copyright "BotFactoryFX"
#property link      "www.botfactoryfx.com"
#property version   "1.00"
#property strict
#property description "Strategy: ${e.name.replace(/"/g,"'")}"
#property description "Symbol: ${e.symbol} \xb7 Timeframe: ${e.timeframe}"
#property description "LONG:  ${eL(e.entryLong)}"
#property description "SHORT: ${eL(e.entryShort)}"
${eC(a)}
//--- Inputs
extern string  StrategyName    = "${e.name.replace(/"/g,"'")}";
${tr(e,"extern")}
${c.tamano}
extern int     MagicNumber     = ${(0,d.magicDe)(e.id)};  // from the strategy's id: tells this robot's trades apart
${ez(e,"// ")}
${eR(a)}${c.ajustes}
//--- Internal state
datetime g_lastBarTime = 0;
datetime g_dayStart    = 0;
double   g_dayStartBalance = 0;
int      g_tradesToday = 0;
bool     g_faltaDato   = false;  // a read found no data: do not decide on this tick
${c.estado}${eF(a)}
//+------------------------------------------------------------------+
//| Expert initialization                                            |
//+------------------------------------------------------------------+
int OnInit() {
${eU(a)}${c.arranqueDelDia}${c.alArrancar}  // The heartbeat, every minute even with the market closed: see BFX_Latido.
  EventSetTimer(60);
  BFX_Latido();
  // And to the journal: it starts here (see BFX_Diario).
  BFX_DiarioArranca();
  Print("BotFactoryFX EA initialized: ${e.name.replace(/"/g,"'")}");
  return(INIT_SUCCEEDED);
}

//+------------------------------------------------------------------+
//| Expert deinitialization                                          |
//+------------------------------------------------------------------+
void OnDeinit(const int reason) {
  EventKillTimer();
  // Taken off its chart, it is gone on purpose: its heartbeat goes with it.
  // Not when the terminal closes: then it is the connector that stops beating.
  if (reason == REASON_REMOVE || reason == REASON_CHARTCLOSE) FileDelete(BFX_FicheroDelLatido(), FILE_COMMON);
  Print("BotFactoryFX EA deinitialized. Reason: ", reason);
}

//+------------------------------------------------------------------+
//| OnTick — only act on new bar to avoid intra-bar noise            |
//+------------------------------------------------------------------+
void OnTick() {
  // Only evaluate on a new bar (matches BotFactoryFX backtest semantics)
  datetime currBarTime = iTime(_Symbol, _Period, 0);
${c.mismaVela}
${eH(a)}
  // The broker's trading session first (20-11-2026): the first price of a bar
  // can come before the broker lets anyone trade — US shares and ETFs quote at
  // 16:31 and trade from 16:32 at some brokers; a currency opens its week at
  // 00:00 and trades from 00:04. Orders sent then are refused ("market
  // closed") and this bar would not be decided again, so it waits for the
  // first price inside the session: the first anyone can trade at.
  if (!BFX_SesionAbierta()) return;
  // The rules read bars that have CLOSED: here bar 1, the one that has just
  // closed, as the backtest decides on each bar once it is complete. A read
  // with no data yet (a history still loading: error 4066) is not a zero:
  // this bar is retried on the next tick instead of decided on it.
  g_faltaDato = false;
  ResetLastError();
  bool salir = CheckExit();
  bool largo = CheckLongEntry();
  bool corto = CheckShortEntry();
  int bfxError = GetLastError();
  if (g_faltaDato || bfxError == ERR_HISTORY_WILL_UPDATED || bfxError == ERR_NO_HISTORY_DATA) return;
  g_lastBarTime = currBarTime;
${c.compruebaHuso}${c.alCerrar}${c.trasDecidir}  BFX_Latido();
}

//+------------------------------------------------------------------+
//| Entry condition evaluators (generated from BotFactoryFX rules)   |
//+------------------------------------------------------------------+
${s}

${n}

${l}

${c.funciones}

//+------------------------------------------------------------------+
//| Helpers                                                          |
//+------------------------------------------------------------------+
${e6("mql4",h)}

${e3()}
${eE(e,a)}`})(e,t,r,o,i))}(C,$,j,a,y);case"mql5":return function(e,r=null,o={},i=null,a=null){let s=eK(e);return s?er(`${s.reason} ${s.detail}`):eX(()=>(function(e,r,o,i,a=null){let s=eu(e,"mql5",o),n=function(e,r){let o=new Set,i=[],a=e=>{if(!ti.has(e.type))return;let s=ef(e,r),n=0===s.n?"":`_r${s.n}`,d=s.simbolo,h=s.periodo;if("MACD"===e.type||"MACD_SIGNAL"===e.type||"MACD_HIST"===e.type){let{fast:t,slow:r,signal:a}="MACD"===e.type?{...(0,w.unpackMacdPeriod)(e.period),signal:9}:(0,w.unpackMacdSignalPeriod)(e.period),l=eT(t,r,a);if(o.has(`${s.n}|${l}`))return;o.add(`${s.n}|${l}`);let c=`h_macd_${t}_${r}_${a}${n}`;i.push({varName:c,type:"MACD",period:e.period,handle:c,serie:s.n,clave:l,etiqueta:`MACD(${t}, ${r}, ${a})`,initExpr:`iMACD(${d}, ${h}, ${t}, ${r}, ${a}, PRICE_CLOSE)`});return}let c=(0,t.periodoQueSeLee)(e.type,e.period),u=`${e.type}-${c}`,f=`${s.n}|${u}`;if(o.has(f))return;o.add(f);let p=`h_${e.type.toLowerCase()}_${c}${n}`,b="",m=e.period;switch(e.type){case"SMA":b=`iMA(${d}, ${h}, ${m}, 0, MODE_SMA, PRICE_CLOSE)`;break;case"EMA":b=`iMA(${d}, ${h}, ${m}, 0, MODE_EMA, PRICE_CLOSE)`;break;case"SMMA":b=`iMA(${d}, ${h}, ${m}, 0, MODE_SMMA, PRICE_CLOSE)`;break;case"LWMA":b=`iMA(${d}, ${h}, ${m}, 0, MODE_LWMA, PRICE_CLOSE)`;break;case"RSI":b=`iRSI(${d}, ${h}, ${m}, PRICE_CLOSE)`;break;case"ATR":b=`iATR(${d}, ${h}, ${m})`;break;case"PSAR":b=`iSAR(${d}, ${h}, ${l.PSAR_PASO}, ${l.PSAR_MAXIMO})`;break;case"STOCH_K":case"STOCH_D":b=`iStochastic(${d}, ${h}, ${m}, 3, 1, MODE_SMA, STO_LOWHIGH)`;break;case"CCI":b=`iCCI(${d}, ${h}, ${m}, PRICE_TYPICAL)`;break;case"WILLIAMS_R":b=`iWPR(${d}, ${h}, ${m})`;break;case"MFI":b=`iMFI(${d}, ${h}, ${m}, VOLUME_TICK)`;break;case"DEMARKER":b=`iDeMarker(${d}, ${h}, ${m})`;break;case"AO":b=`iAO(${d}, ${h})`;break;case"AC":b=`iAC(${d}, ${h})`;break;case"STDDEV":b=`iStdDev(${d}, ${h}, ${m}, 0, MODE_SMA, PRICE_CLOSE)`;break;case"BB_UPPER":case"BB_MIDDLE":case"BB_LOWER":case"BB_WIDTH":{let{period:e,dev:t}=(0,w.unpackBollingerPeriod)(m);b=`iBands(${d}, ${h}, ${e}, 0, ${t}, PRICE_CLOSE)`;break}case"TRIX":case"CHAIKIN_VOL":default:return;case"KELTNER_UPPER":case"KELTNER_LOWER":{let{emaPeriod:t,atrPeriod:r}=(0,w.unpackKeltnerPeriod)(m);a({type:"EMA",period:t,barsAgo:0,seriesId:e.seriesId}),a({type:"ATR",period:r,barsAgo:0,seriesId:e.seriesId});return}}let g=(0,w.componentesEnTexto)(e.type,c)??String(c),y=(0,t.indicatorNeedsPeriod)(e.type)?`${e.type}(${g})`:e.type;i.push({varName:p,type:e.type,period:c,handle:p,initExpr:b,serie:s.n,clave:u,etiqueta:y})};for(let t of(0,c.bloquesQueLee)(e))for(let e of t.conditions)for(let{ref:t}of eb(e))a(t);return i}(e,s);s.usos=n;let h=eA(e.entryLong,"CheckLongEntry",s),u=eA(e.entryShort,"CheckShortEntry",s),f=eA(e.exit,"CheckExit",s),p=e1(i),b=to(e,"mql5",eJ(i),p,s.sesionIntradia,r?.clock??null,te(e,s),eQ(i,p),e0(a)),m=ej(e),g=n.map(e=>`int ${e.handle} = INVALID_HANDLE;`).join("\n"),y=n.map(e=>{let t=0===e.serie?null:s.otras.find(t=>t.n===e.serie),r=t?` on ", ${t.simbolo}, "`:"";return`  ${e.handle} = ${e.initExpr};
  if (${e.handle} == INVALID_HANDLE) {
    Print("Failed to create ${e.etiqueta} handle${r}: ", GetLastError());
    return INIT_FAILED;
  }`}).join("\n"),_=n.map(e=>`  IndicatorRelease(${e.handle});`).join("\n");return`//+------------------------------------------------------------------+
//| ${ei(e,"mql5")}
//| Generated by BotFactoryFX — www.botfactoryfx.com
//+------------------------------------------------------------------+
${eo(r)}${eD(e,s,o)}${b.cabecera}#property copyright "BotFactoryFX"
#property link      "www.botfactoryfx.com"
#property version   "1.00"
#property description "Strategy: ${e.name.replace(/"/g,"'")}"
#property description "Symbol: ${e.symbol} \xb7 Timeframe: ${e.timeframe}"
${eC(s)}
#include <Trade\\Trade.mqh>
CTrade trade;

//--- Inputs
input string  StrategyName    = "${e.name.replace(/"/g,"'")}";
${tr(e,"input")}
${b.tamano}
input ulong   MagicNumber     = ${(0,d.magicDe)(e.id)};  // from the strategy's id: tells this robot's trades apart
${ez(e,"// ")}
${eR(s)}${b.ajustes}
//--- Indicator handles
${g||"// (no indicator-based conditions — price-only strategy)"}
${m?"int g_trailingAtrHandle = INVALID_HANDLE;  // dedicated ATR handle for trailing stop":""}

//--- Internal state
datetime g_lastBarTime = 0;
int      g_currentDay  = -1;
double   g_dayStartBalance = 0;
int      g_tradesToday = 0;
bool     g_faltaDato   = false;  // a read found no data: do not decide on this tick
${b.estado}${eF(s)}
//+------------------------------------------------------------------+
//| Expert initialization                                            |
//+------------------------------------------------------------------+
int OnInit() {
  // Stamp our own trades, so the management functions below can recognise them.
  trade.SetExpertMagicNumber(MagicNumber);
${eU(s)}${y||"  // No indicator handles needed"}
${m?`  // Trailing-stop ATR handle
  g_trailingAtrHandle = iATR(_Symbol, _Period, TrailingStopAtrPeriod);
  if (g_trailingAtrHandle == INVALID_HANDLE) {
    Print("Failed to create trailing-stop ATR handle: ", GetLastError());
    return INIT_FAILED;
  }`:""}
${b.arranqueDelDia}${b.alArrancar}  // The heartbeat, every minute even with the market closed: see BFX_Latido.
  EventSetTimer(60);
  BFX_Latido();
  // And to the journal: it starts here (see BFX_Diario).
  BFX_DiarioArranca();
  Print("BotFactoryFX EA initialized: ${e.name.replace(/"/g,"'")}");
  return INIT_SUCCEEDED;
}

//+------------------------------------------------------------------+
//| Expert deinitialization                                          |
//+------------------------------------------------------------------+
void OnDeinit(const int reason) {
  EventKillTimer();
  // Taken off its chart, it is gone on purpose: its heartbeat goes with it.
  // Not when the terminal closes: then it is the connector that stops beating.
  if (reason == REASON_REMOVE || reason == REASON_CHARTCLOSE) FileDelete(BFX_FicheroDelLatido(), FILE_COMMON);
${_||"  // No indicator handles to release"}
${m?"  if (g_trailingAtrHandle != INVALID_HANDLE) IndicatorRelease(g_trailingAtrHandle);":""}
}

//+------------------------------------------------------------------+
//| OnTick — evaluate on new bar only                                |
//+------------------------------------------------------------------+
void OnTick() {
  datetime currBarTime = iTime(_Symbol, _Period, 0);
${b.mismaVela}
${eH(s)}
  // The broker's trading session first (20-11-2026): the first price of a bar
  // can come before the broker lets anyone trade — US shares and ETFs quote at
  // 16:31 and trade from 16:32 at some brokers; a currency opens its week at
  // 00:00 and trades from 00:04. Orders sent then are refused ("market
  // closed") and this bar would not be decided again, so it waits for the
  // first price inside the session: the first anyone can trade at.
  if (!BFX_SesionAbierta()) return;
  // The rules read bars that have CLOSED: here bar 1, the one that has just
  // closed, as the backtest decides on each bar once it is complete. A read
  // with no data yet (an indicator still calculating, a history still
  // loading) is not a zero: this bar is retried on the next tick instead.
  g_faltaDato = false;
  bool salir = CheckExit();
  bool largo = CheckLongEntry();
  bool corto = CheckShortEntry();
  if (g_faltaDato) return;
  g_lastBarTime = currBarTime;
${b.compruebaHuso}${b.alCerrar}${b.trasDecidir}  BFX_Latido();
}

//+------------------------------------------------------------------+
//| Indicator value reader (specified buffer at given shift)          |
//+------------------------------------------------------------------+
double GetIndicatorValue(int handle, int shift, int bufferIndex = 0) {
  double buf[];
  // No value yet is not a zero: flag it, and OnTick retries on the next tick.
  if (shift < 0 || CopyBuffer(handle, bufferIndex, shift, 1, buf) != 1 || buf[0] == EMPTY_VALUE) {
    g_faltaDato = true;
    return 0.0;
  }
  return buf[0];
}

//+------------------------------------------------------------------+
//| Entry condition evaluators (generated from BotFactoryFX rules)   |
//+------------------------------------------------------------------+
${h}

${u}

${f}

${b.funciones}

//+------------------------------------------------------------------+
//| Helpers                                                          |
//+------------------------------------------------------------------+
${e6("mql5",p)}

${e3()}
${eE(e,s)}`})(e,r,o,i,a))}(C,$,j,a,y);case"jforex":return(0,g.comentariosDeLineaJava)(function(e,r=null,o={},i=null){var a,n,l;let f,p,m=tI(e,i);if(m)return er(`${m.reason} ${m.detail}`.trim());let g=tS(e,i),y=t$(e),_=function(e,t){let r=new Map,o=new Set;for(let i of(0,b.seriesQueLee)(e,t)){let e=tx(i.timeframe);if(null===e)throw new k.ErrorConPlantilla("JForex: no Period for {series} ({timeframe})",{series:i.id,timeframe:i.timeframe});let t=function(e,t){let r=e.replace(/[^A-Za-z0-9]/g,"_"),o=/^[A-Za-z]/.test(r)?r:`s${r}`,i=o;for(let e=2;t.has(i);e++)i=`${o}${e}`;return t.add(i),i}(i.id,o);r.set(i.id,{serie:i,inst:`${t}Instrument`,per:`${t}Period`,instrumento:tv(i.symbol),periodo:e})}let i=tl.has(e.timeframe)?null:{inst:"instrument",per:"period"};return{series:r,usados:new Set,graficoPorHora:i}}(e,o),w=tf(e.entryLong,"checkLongEntry",_),S=tf(e.entryShort,"checkShortEntry",_),T=tf(e.exit,"checkExit",_),$=function(e,t){let{largo:r,corto:o}=(0,c.nivelesDeEntrada)(e);if(!r&&!o)return null;let i=e=>e?th(e,"",t):"bar.getClose()";return{metodo:`
    /** Where the entry order rests before its distance, read on the signal bar as the
     *  rules read it: the level the strategy names, or that bar's close. NaN or 0 is
     *  no value yet, and the backtest places no order then. */
    private double entryLevel(boolean isLong, IBar bar, IBar prevBar, IBar prev2Bar) throws JFException {
        return isLong ? ${i(r)} : ${i(o)};
    }
`,largo:!!r,corto:!!o}}(e,_),E=function(e,r){let o=(0,t.modoDelStop)(e.risk);if("PIPS"===o)return null;let i=(0,t.atrDelStop)(e.risk),a="ATR"===o?"Atr":"Pct";return{metodos:`
    // --- The stop and the target, in ${"ATR"===o?"multiples of the ATR":"percent of the price"} ---

    /** In pips: measured before each entry as the backtest measures them, and fixed
     *  for the trade from then on. */
    private double bfxSl = 0;
    private double bfxTp = 0;
${i?`    /** The ATR that measures them, read on the signal bar as the rules read it. */
    private double bfxAtr = Double.NaN;

    private double bfxAtrDelStop(IBar bar, IBar prevBar, IBar prev2Bar) throws JFException {
        return ${th(i,"",r)};
    }
`:""}
    /** ${"ATR"===o?"stopLossAtr and takeProfitAtr times the ATR of the signal bar":"stopLossPct and takeProfitPct percent of the entry price: the close, or the order's price"}.
     *  No value yet: no entry, as in the backtest. */
    private boolean bfxDistancias(double price) {
        double unit = ${i?"bfxAtr":"price / 100.0"};
        if (!(unit > 0)) return false;
        bfxSl = unit * stopLoss${a} / bfxPip;
        bfxTp = unit * takeProfit${a} / bfxPip;
        return true;
    }
`,atr:!!i}}(e,_),v="ATR"===e.mm.trailingStopMode||e.mm.trailingStopPips>0||e.mm.breakEvenPips>0||e.mm.maxDailyLossPct>0||e.mm.maxTradesPerDay>0||(0,t.llevaCorteDeCuenta)(e.mm);ej(e)&&_.usados.add("atrDelMotor");let x=tv(e.symbol),I=tx(e.timeframe),O=null!==_.graficoPorHora,P=[..._.series.values()],A=P.length>0||O,B=function(e){let t=e.usados;if(0===e.series.size&&!e.graficoPorHora)return"";for(let e of(t.has("refAc")&&t.add("refAo"),t.has("refAo")&&t.add("refAt"),t.has("refBbWidth")&&t.add("refAt2"),t.has("refAt2")&&t.add("refAt"),u.PATTERN_TYPES))t.has(ts(e))&&t.add("refBar");(t.has("refSession")||t.has("refPrice"))&&(t.add("refBar"),t.add("fieldOf")),t.has("refClock")&&(t.add("refBar"),t.add("clockOf")),(t.has("refBar")||t.has("refDeMarker")||t.has("refAtr")||t.has("refRvi")||t.has("refChaikin"))&&t.add("refLast"),t.has("refAt")&&t.add("refLast");let r=[];for(let e of(t.has("refLast")&&r.push(`    /** Start of the last bar of \`p\` that had CLOSED when the chart bar being
     *  evaluated closed. Never the one still forming, whether \`p\` is coarser,
     *  finer or the same as the chart. */
    private long refLast(Period p) throws JFException {
        return history.getPreviousBarStart(p, evalTime);
    }`),t.has("refBar")&&r.push(`    /** Bar \`k\` places back from that one, counted on that series itself.
     *  Null if the history does not have it. */
    private IBar refBar(Instrument inst, Period p, int k) throws JFException {
        List<IBar> bars = history.getBars(inst, p, OfferSide.BID, Filter.WEEKENDS, k + 1, refLast(p), 0);
        if (bars == null || bars.size() < k + 1) return null;
        return bars.get(bars.size() - 1 - k);
    }`),t.has("refClock")&&r.push(`    /** The hour and the day of the week of that bar: see hourOf. NaN if the history
     *  does not have it. */
    private double refHour(Instrument inst, Period p, int k) throws JFException {
        IBar b = refBar(inst, p, k);
        return b == null ? Double.NaN : hourOf(b.getTime());
    }

    private double refDay(Instrument inst, Period p, int k) throws JFException {
        IBar b = refBar(inst, p, k);
        return b == null ? Double.NaN : dayOf(b.getTime());
    }`),t.has("refPrice")&&r.push(`    private double refPrice(Instrument inst, Period p, int k, char field) throws JFException {
        IBar b = refBar(inst, p, k);
        return b == null ? Double.NaN : fieldOf(b, field);
    }`),t.has("refAt")&&r.push(`    /** Value \`k\` places back from the last one of an indicator (oldest first).
     *  NaN when it is missing: every comparison with NaN is false. */
    private static double refAt(double[] v, int k) {
        return v == null || v.length < k + 1 ? Double.NaN : v[v.length - 1 - k];
    }`),t.has("refAt2")&&r.push(`    private static double refAt(double[][] v, int output, int k) {
        return v == null || v.length <= output ? Double.NaN : refAt(v[output], k);
    }`),t.has("refBbWidth")&&r.push(`    private static double refBbWidth(double[][] bands, int k) {
        return (refAt(bands, 0, k) - refAt(bands, 2, k)) / refAt(bands, 1, k);
    }`),t.has("refSession")&&r.push(`    /** Yesterday's high, low, open or close as the backtest reads it: the UTC day
     *  before the day of bar \`k\` of that series. On a daily or longer series each
     *  bar is its own day, so it is the bar before. */
    private double refSession(Instrument inst, Period p, int k, char field) throws JFException {
        IBar b = refBar(inst, p, k);
        if (b == null) return Double.NaN;
        IBar day;
        if (!p.isSmallerThan(Period.DAILY)) {
            day = refBar(inst, p, k + 1);
        } else {
            List<IBar> days = history.getBars(inst, Period.DAILY, OfferSide.BID, Filter.WEEKENDS, 1,
                    history.getPreviousBarStart(Period.DAILY, b.getTime()), 0);
            day = days == null || days.isEmpty() ? null : days.get(days.size() - 1);
        }
        return day == null ? Double.NaN : fieldOf(day, field);
    }`),t.has("refDeMarker")&&r.push(`    /** DeMarker on another series, with the definition the backtest uses. */
    private double refDeMarker(Instrument inst, Period p, int n, int k) throws JFException {
        List<IBar> bars = history.getBars(inst, p, OfferSide.BID, Filter.WEEKENDS, k + n + 1, refLast(p), 0);
        if (bars == null || bars.size() < k + n + 1) return Double.NaN;
        int last = bars.size() - 1 - k;
        double up = 0, down = 0;
        for (int j = 0; j < n; j++) {
            IBar a = bars.get(last - j);
            IBar b = bars.get(last - j - 1);
            up += Math.max(0, a.getHigh() - b.getHigh());
            down += Math.max(0, b.getLow() - a.getLow());
        }
        if (up + down == 0) return 0.5;
        return up / (up + down);
    }`),t.has("refAtr")&&r.push(`    /** ATR on another series as the backtest computes it (see atrAt): the mean
     *  true range of its n bars ending \`k\` bars back. NaN without n + 1 of them. */
    private double refAtr(Instrument inst, Period p, int n, int k) throws JFException {
        if (n < 1) return Double.NaN;
        List<IBar> bars = history.getBars(inst, p, OfferSide.BID, Filter.WEEKENDS, k + n + 1, refLast(p), 0);
        if (bars == null || bars.size() < k + n + 1) return Double.NaN;
        int last = bars.size() - 1 - k;
        double sum = 0;
        for (int j = last - n + 1; j <= last; j++) {
            IBar b = bars.get(j);
            double prevClose = bars.get(j - 1).getClose();
            sum += Math.max(b.getHigh() - b.getLow(), Math.max(Math.abs(b.getHigh() - prevClose), Math.abs(b.getLow() - prevClose)));
        }
        return sum / n;
    }`),t.has("refChaikin")&&r.push(`    /** Chaikin volatility on another series as the backtest computes it (see
     *  chaikinAt): the n + 10 ranges ending \`k\` bars back, oldest first. NaN without
     *  n + 11 bars up to the one read, or with no range in the seed. */
    private double refChaikin(Instrument inst, Period p, int n, int k) throws JFException {
        if (n < 1) return Double.NaN;
        List<IBar> bars = history.getBars(inst, p, OfferSide.BID, Filter.WEEKENDS, k + n + 11, refLast(p), 0);
        if (bars == null || bars.size() < k + n + 11) return Double.NaN;
        int last = bars.size() - 1 - k, first = last - n - 9;
        double alpha = 2.0 / (n + 1.0), sum = 0;
        for (int j = first; j < first + n; j++) sum += bars.get(j).getHigh() - bars.get(j).getLow();
        double seed = sum / n, ema = seed;
        for (int j = first + n; j <= last; j++) ema = (bars.get(j).getHigh() - bars.get(j).getLow()) * alpha + ema * (1.0 - alpha);
        return seed == 0 ? Double.NaN : (ema - seed) / seed * 100.0;
    }`),t.has("refRvi")&&r.push(`    /** RVI on another series as the backtest computes it (see rviAt): weights
     *  1-2-2-1 per term. NaN without n + 3 bars up to the one read. */
    private double refRvi(Instrument inst, Period p, int n, int k) throws JFException {
        if (n < 1) return Double.NaN;
        List<IBar> bars = history.getBars(inst, p, OfferSide.BID, Filter.WEEKENDS, k + n + 3, refLast(p), 0);
        if (bars == null || bars.size() < k + n + 3) return Double.NaN;
        int last = bars.size() - 1 - k;
        double body = 0, range = 0;
        for (int j = last - n + 1; j <= last; j++) {
            IBar b0 = bars.get(j), b1 = bars.get(j - 1), b2 = bars.get(j - 2), b3 = bars.get(j - 3);
            body += (b0.getClose() - b0.getOpen()) + 2.0 * (b1.getClose() - b1.getOpen())
                  + 2.0 * (b2.getClose() - b2.getOpen()) + (b3.getClose() - b3.getOpen());
            range += (b0.getHigh() - b0.getLow()) + 2.0 * (b1.getHigh() - b1.getLow())
                   + 2.0 * (b2.getHigh() - b2.getLow()) + (b3.getHigh() - b3.getLow());
        }
        return range == 0 ? 0 : body / range;
    }`),t.has("refAo")&&r.push(`    /** Awesome Oscillator on another series: SMA(5) - SMA(34) of the median price. */
    private double refAo(Instrument inst, Period p, int k) throws JFException {
        long t = refLast(p);
        return refAt(indicators.sma(inst, p, OfferSide.BID, IIndicators.AppliedPrice.MEDIAN_PRICE, 5, Filter.WEEKENDS, k + 1, t, 0), k)
             - refAt(indicators.sma(inst, p, OfferSide.BID, IIndicators.AppliedPrice.MEDIAN_PRICE, 34, Filter.WEEKENDS, k + 1, t, 0), k);
    }`),t.has("refAc")&&r.push(`    /** Accelerator on another series: the AO minus its own 5-bar mean. */
    private double refAc(Instrument inst, Period p, int k) throws JFException {
        double sum = 0;
        for (int j = 0; j < 5; j++) sum += refAo(inst, p, k + j);
        return refAo(inst, p, k) - sum / 5.0;
    }`),u.PATTERN_TYPES)){let o=ts(e);if(!t.has(o))continue;let i=(0,u.miraLaAnterior)(e)?`
        IBar p = refBar(inst, per, k + 1);
        if (p == null) return 0.0;`:"";r.push(`    private double ${o}(Instrument inst, Period per, int k) throws JFException {
        IBar b = refBar(inst, per, k);
        if (b == null) return Double.NaN;${i}
        return (${(0,u.expresionDePatron)(e,tn)}) ? 1.0 : 0.0;
    }`)}if(t.has("fieldOf")&&r.push(td),0===r.length)return"";let o=e.graficoPorHora?"Read by time, the chart included: each series as it stood when the chart bar closed":"Other series: read as they stood when the chart bar closed";return`

    // --- ${o} ---

${r.join("\n\n")}`}(_),L=(f=[],(_.usados.has("clockAt")&&(_.usados.add("clockOf"),f.push(`    /** The hour and the day of the week of the chart bar \`shift\` places back
     *  (1 = the one that just closed): see hourOf. NaN if the history does not have it. */
    private double hourAt(int shift) throws JFException {
        IBar b = history.getBar(instrument, period, OfferSide.BID, shift);
        return b == null ? Double.NaN : hourOf(b.getTime());
    }

    private double dayAt(int shift) throws JFException {
        IBar b = history.getBar(instrument, period, OfferSide.BID, shift);
        return b == null ? Double.NaN : dayOf(b.getTime());
    }`)),_.usados.has("clockOf")&&f.push(`    /** The hour (0-23) a bar opened at, and its day of the week (1 Monday ... 7
     *  Sunday), in UTC as the backtest read them. 1 January 1970 was a Thursday. */
    private static double hourOf(long t) {
        return Math.floorMod(t, 86400000L) / 3600000L;
    }

    private static double dayOf(long t) {
        return Math.floorMod(Math.floorDiv(t, 86400000L) + 3L, 7L) + 1L;
    }`),_.usados.has("priceAt")&&f.push(`    /** Open, high, low or close of the chart bar \`shift\` places back
     *  (1 = the one that just closed). NaN if the history does not have it. */
    private double priceAt(int shift, char field) throws JFException {
        IBar b = history.getBar(instrument, period, OfferSide.BID, shift);
        return b == null ? Double.NaN : fieldOf(b, field);
    }`),_.usados.has("sessionLevel")&&f.push(`    /** Yesterday's high, low, open or close as the backtest reads it: the UTC day
     *  before the day of the chart bar \`k\` places back from the one that just
     *  closed. On a daily or longer chart each bar is its own day, so it is the
     *  bar before. */
    private double sessionLevel(int k, char field) throws JFException {
        IBar b = history.getBar(instrument, period, OfferSide.BID, 1 + k);
        if (b == null) return Double.NaN;
        IBar day;
        if (!period.isSmallerThan(Period.DAILY)) {
            day = history.getBar(instrument, period, OfferSide.BID, 2 + k);
        } else {
            List<IBar> days = history.getBars(instrument, Period.DAILY, OfferSide.BID, Filter.WEEKENDS, 1,
                    history.getPreviousBarStart(Period.DAILY, b.getTime()), 0);
            day = days == null || days.isEmpty() ? null : days.get(days.size() - 1);
        }
        return day == null ? Double.NaN : fieldOf(day, field);
    }`),(_.usados.has("priceAt")||_.usados.has("sessionLevel"))&&!_.usados.has("fieldOf")&&f.push(td),0===f.length)?"":`

${f.join("\n\n")}`),N=tg(e),M=ty(e),D=tw(e),C="MARKET"!==N.tipo||null!==M,R=function(e,t,r){let o=Y(e,"jforex",t);if(!o)return"";let i=[" * REFERENCE SERIES — CHECK BEFORE TRADING"," *"," * Besides the chart it runs on, this strategy reads these series:"];for(let e of o.series){let t=r.series.get(e.id);if(!t)continue;let o=e.declaredTimeframe!==e.timeframe?` (loaded as ${e.declaredTimeframe}; its bars are ${e.timeframe})`:"";i.push(tb(` *   ${e.id} → ${e.symbol} ${e.timeframe}${o} → setting "Series ${e.id}: instrument" = ${t.instrumento.expr}, timeframe ${t.periodo}`))}for(let e of(i.push(" *"),o.puntos))i.push(...tm(e," * - "," *   "));return i.push(" *"),`${i.join("\n")}
`}(e,o,_),F=(e,t,r,o,i)=>t.constante?"":`        if (${e} == null) {
            console.getErr().println(${tp(`BotFactoryFX: the backtest ${i} ${o}, and JForex has no instrument by that name. Choose it in the setting "${r}" and start again.`)});
            context.stop();
            return;
        }
`,U=F("instrument",x,"Instrument",e.symbol,"traded")+P.map(e=>F(e.inst,e.instrumento,`Series ${e.serie.id}: instrument`,e.serie.symbol,"read")).join(""),H=""!==U,W=P.map(e=>{let t=e.serie.symbol;return`    @Configurable(value = ${tp(`Series ${e.serie.id}: instrument`)}, description = ${tp(`The backtest read ${t}. Change it only if your account names that market differently.`)})
    public Instrument ${e.inst} = ${e.instrumento.expr};
    @Configurable(value = ${tp(`Series ${e.serie.id}: timeframe`)}, description = ${tp(`Part of the strategy: the backtest read ${e.serie.timeframe} bars. Do not change it.`)}, readOnly = true)
    public Period ${e.per} = ${e.periodo};
`}).join(""),K=O?`    @Configurable(value = "Period", description = ${tp(`Part of the strategy: the backtest read ${e.timeframe} bars. Do not change it.`)}, readOnly = true)
    public Period period = ${I};`:`    @Configurable("Period")            public Period   period     = ${I};`,X=O?`${tm(`CHART ${e.timeframe}: JForex has no predefined ${e.timeframe} and calls onBar only for its predefined periods. This strategy creates ${e.timeframe} as a custom period, in UTC, subscribes to its bars when it starts, and decides once per closed ${e.timeframe} bar, reading every series by time. Run it on ${e.symbol}.`," * "," * ").join("\n")}
 *
`:"",j=O?`        // JForex calls onBar only for its predefined periods, and ${e.timeframe} is not one:
        // the chart's own bars come from this feed, once each, when they close.
        context.subscribeToBarsFeed(instrument, period, OfferSide.BID, new com.dukascopy.api.feed.IBarFeedListener() {
            @Override
            public void onBar(Instrument feedInstrument, Period feedPeriod, OfferSide side, IBar bar) {
                try {
                    onChartBar(bar);
                } catch (JFException e) {
                    console.getErr().println("BotFactoryFX: " + e.getMessage());
                }
            }
        });
`:"",q=O?`    @Override
    public void onBar(Instrument instrument, Period period, IBar askBar, IBar bidBar) throws JFException {
        // Nothing to decide here: JForex calls this only for its predefined periods. This
        // chart's ${e.timeframe} bars arrive through the feed subscribed in onStart. But
        // a bar of any period says the robot is alive (bfxBeat).
        bfxBeat(false);
        bfxUnanswered(false);
    }

    /** One closed ${e.timeframe} bar of the chart, from the feed subscribed in onStart. */
    private void onChartBar(IBar bidBar) throws JFException {
${H?"        if (!ready) return;\n":""}        // When this chart bar closed: every series, the chart's included, is read as it stood then.
        evalTime = history.getNextBarStart(this.period, bidBar.getTime());
`:`    @Override
    public void onBar(Instrument instrument, Period period, IBar askBar, IBar bidBar) throws JFException {
        // A bar of any period, even one without prices, says the robot is alive (bfxBeat).
        bfxBeat(false);
        bfxUnanswered(false);
        if (${H?"!ready || ":""}instrument != this.instrument || period != this.period) return;
${P.length>0?`
        // When this chart bar closed: every other series is read as it stood then.
        evalTime = history.getNextBarStart(this.period, bidBar.getTime());
`:""}
        // bidBar is the bar that just closed (shift 1; shift 0 is the one now forming).
        // The rules also get the two bars before it, for crossings, PREV_CLOSE and turns.
        IBar prevBar = history.getBar(instrument, period, OfferSide.BID, 2);
        if (prevBar == null) return;
        IBar prev2Bar = history.getBar(instrument, period, OfferSide.BID, 3);
        if (prev2Bar == null) return;
`,V=function(e,r,o,i=null,a=null){var n,l;let d,c,u,f,p=e.mm,b="ATR"===p.trailingStopMode||p.trailingStopPips>0||p.breakEvenPips>0||p.maxDailyLossPct>0||p.maxTradesPerDay>0||(0,t.llevaCorteDeCuenta)(p),m=(0,t.llevaCorteDeCuenta)(p),g=tg(e),y="MARKET"!==g.tipo,_=null!==ty(e),w=t_(e)?" && clockAllowsNewTrades(bidBar)":"",k=p.maxTradesPerDay>0,S=y||_,T=`        // What is sent from here on belongs to the bar just decided (see the journal).
        bfxBarSent = bidBar.getTime();
${S?`        // This chart bar's number${_?", and its start":""}. The backtest counts in bars how
        // long ${_?`a trade has been open${y?" and how long an entry order waits":""}`:"an entry order waits"}.
        bfxBar++;
${_?"        bfxBarTime = bidBar.getTime();\n":""}
`:""}        // The day of this bar, as the backtest counts it: from the start of its
        // first bar, before that bar's stop or target touched the account. A day
        // is keyed by the UTC date the bar starts on, so a weekend in between
        // changes nothing, and on a monthly chart every bar is a day of its own.
        long today = Math.floorDiv(bidBar.getTime(), 86400000L);
        if (today != currentDay) {
            currentDay = today;
            dayStartEquity = Double.isNaN(equityAtBarEnd) ? bfxEquity : equityAtBarEnd;
            tradesToday = ${k?"bfxFirstBar ? bfxTradesOn(today, bidBar) : 0":"0"};
        }
${m?`        // The UTC week of this bar, for the account cut-off: from Monday 00:00 UTC
        // (1 January 1970 was a Thursday), from the equity at its first bar.
        long week = Math.floorDiv(today + 3, 7L);
        if (week != killWeek) {
            killWeek = week;
            killWeekStart = Double.isNaN(equityAtBarEnd) ? bfxEquity : equityAtBarEnd;
            killWeekPnl = 0;
            saveCutOff();
        }
`:""}${k?"        bfxFirstBar = false;\n":""}${y?`        // An entry order a previous run left waiting: it is this run's now, with the
        // bars it has left, as the backtest keeps it.
        if (bfxLeftOrder != null) takeOverEntryOrder(bidBar);

        // What the entry order did while this bar formed. If it filled — even if its
        // stop or target has closed it already — the trade is counted from this bar,
        // and on this day, as the backtest counts it.
        boolean entryOrderWaited = checkEntryOrder();
`:""}
        // What the backtest does at the close of each bar, in its order. The stop and
        // the target have had the whole bar at the broker. Then the exit rule;${_?`
        // then the clock; then break-even and the trailing stop on what is still open;
        // then, flat — also when the trade has just closed — a new ${y?"entry order":"one"}, long first.`:`
        // then break-even and the trailing stop on what is still open; then, flat — also
        // when the trade has just closed — a new ${y?"entry order":"one"}, long first.`}${o?`
        // (The rules read every bar by time: they are not handed the bars before this one.)`:""}
        boolean salir = checkExit(${r});
        boolean largo = checkLongEntry(${r});
        boolean corto = checkShortEntry(${r});
        if (salir) closeAllPositions("${h.PARA_QUE.salida}");
${_?"        closeOnTime(bidBar);\n":""}        manageOpenPositions(bidBar);
${y?`        // While an entry order waits the backtest takes no new signal, and that
        // includes the bar it expires on: this is where it is cancelled. What stops a
        // new entry goes to the journal: W an order waiting, P a trade open at this
        // close, D the day's limits, the cut-off or the trading hours.
        String bfxDoor = "-";
        if (entryOrderWaited) bfxDoor = "W";
        else if (countPositions() > 0) bfxDoor = "P";
        else if (!(dayAllowsNewTrades()${w})) bfxDoor = "D";
        if (entryOrderWaited) expireEntryOrder(bidBar);
        else if (bfxDoor.equals("-")) {${a?.atr?`
            bfxAtr = bfxAtrDelStop(${r});`:""}
            if (largo) placeEntryOrder(true, bidBar.getClose()${i?`, entryLevel(true, ${r})`:""});
            else if (corto) placeEntryOrder(false, bidBar.getClose()${i?`, entryLevel(false, ${r})`:""});
        }`:`        // What stops a new entry, if anything (see the journal): P a trade open at
        // this close, D the day's limits, the cut-off or the trading hours.
        String bfxDoor = "-";
        if (countPositions() > 0) bfxDoor = "P";
        else if (!(dayAllowsNewTrades()${w})) bfxDoor = "D";
        if (bfxDoor.equals("-")) {${a?.atr?`
            bfxAtr = bfxAtrDelStop(${r});`:""}
            if (largo) {
                if (${a?"bfxDistancias(bidBar.getClose()) && ":""}openTrade(IEngine.OrderCommand.BUY, bidBar.getClose())) tradesToday++;
            } else if (corto) {
                if (${a?"bfxDistancias(bidBar.getClose()) && ":""}openTrade(IEngine.OrderCommand.SELL, bidBar.getClose())) tradesToday++;
            }
        }`}
        // The bar, to the journal: what the rules said, and what stopped an entry.
        bfxJournalBar(bidBar, salir, largo, corto, bfxDoor);
        settleClosedTrades();
        equityAtBarEnd = bfxEquity;
        // Decided. Until the next close, what is sent belongs to the bar now forming.
        bfxDecided = bidBar.getTime();
        bfxBarSent = history.getNextBarStart(this.period, bidBar.getTime());
        bfxBeat(true);
`,$=b?`${m?`        // The account cut-off first: once it trips, nothing else matters.
        settleClosedTrades();
        if (killHalted) return false;
`:""}        if (maxTradesPerDay > 0 && tradesToday >= maxTradesPerDay) return false;
        if (maxDailyLossPct > 0 && dayStartEquity > 0) {
            settleClosedTrades();
            if ((dayStartEquity - bfxEquity) / dayStartEquity * 100.0 >= maxDailyLossPct) return false;
        }
        return true;`:"        return true;",E=p.breakEvenPips>0?`
            // Break-even: once, when the best price is breakEvenPips past the entry.
            // The stop goes to the entry itself, as in the backtest.
            if (breakEvenPips > 0 && !bfxBreakEven && (bfxBest - entry) * sign / pip >= breakEvenPips) {
                stop = entry;
                bfxBreakEven = true;
            }`:"",v=ej(e)?`
            // Trailing stop: ATR x trailingStopAtrMult behind the best price, with the
            // ATR of the bar that has just closed (none while it has too few bars).
            // From the first bar, before break-even and after it, only ever forward.
            double atr = bfxAtr(bar, trailingStopAtrPeriod);
            if (atr > 0 && trailingStopAtrMult > 0) {
                double trailed = bfxBest - atr * trailingStopAtrMult * sign;
                if (stop <= 0 || (trailed - stop) * sign > 0) stop = trailed;
            }`:eq(e)?`
            // Trailing stop: trailingStopPips behind the best price. From the first bar,
            // before break-even and after it, and only ever forward.
            if (trailingStopPips > 0) {
                double trailed = bfxBest - trailingStopPips * pip * sign;
                if (stop <= 0 || (trailed - stop) * sign > 0) stop = trailed;
            }`:"",x=ej(e)?`

    /** The backtest's ATR of the bar that has just closed: the mean true range of
     *  its last n bars, that one included. NaN while there are fewer than n + 1. */
    private double bfxAtr(IBar closed, int n) throws JFException {
        if (n < 1) return Double.NaN;
        List<IBar> bars = history.getBars(instrument, this.period, OfferSide.BID, Filter.WEEKENDS, n + 1, closed.getTime(), 0);
        if (bars == null || bars.size() < n + 1) return Double.NaN;
        double sum = 0;
        for (int k = bars.size() - n; k < bars.size(); k++) {
            IBar b = bars.get(k);
            double prevClose = bars.get(k - 1).getClose();
            sum += Math.max(b.getHigh() - b.getLow(), Math.max(Math.abs(b.getHigh() - prevClose), Math.abs(b.getLow() - prevClose)));
        }
        return sum / n;
    }`:"",I=eV(e)?`    // --- Break-even and trailing stop, as the backtest runs them ---
    //
    // Both are measured from the best price the trade has reached since entry —
    // the highest high of the bars since then for a buy, the lowest low for a
    // sell — and move the stop once per bar, at its close. Never from where the
    // price happens to be now.

    /** The trade the two fields below belong to. */
    private String bfxTrade = null;
    /** Its best price since entry, over the bars that have closed. */
    private double bfxBest = 0;
    /** Whether break-even has fired for it. */
    private boolean bfxBreakEven = false;
    /** The last entry this run sent, and where the backtest books it, exactly: the
     *  price its stop and target were measured from. */
    private String bfxBookedLabel = null;
    private double bfxBooked = Double.NaN;

    private void manageOpenPositions(IBar bar) throws JFException {
        double pip = bfxPip;
        for (IOrder order : engine.getOrders()) {
            if (!bfxOwns(order)) continue;
            if (order.getState() != IOrder.State.FILLED) continue;
            int sign = order.isLong() ? 1 : -1;
            // All of this is worked out on the bid, which is where the backtest works
            // it out: a sell's entry, its best price and its stop are a spread below
            // what JForex quotes for it, and only the stop that goes out is moved back
            // up. Measuring a sell on the ask instead is the same number, reached by
            // another sum, and at a price exactly break-even pips past the entry the
            // two round differently.
            double spread = sign > 0 ? 0 : bfxSpread();
            // The entry as the backtest books it, which break-even moves the stop to and
            // the best price starts from: exactly where this run measured the stop and
            // the target from. An order resting between two steps of the price grid
            // fills on one of them, less than a step away. A trade found open after a
            // restart has only its fill.
            double entry = (order.getLabel().equals(bfxBookedLabel) ? bfxBooked : order.getOpenPrice()) - spread;
            double stop = order.getStopLossPrice() - spread;
            if (!order.getId().equals(bfxTrade)) {
                // A trade not managed yet starts from its entry, as in the backtest. One
                // found open after a restart carries the bars it has been open: its best
                // price is the highest high since it filled (the lowest low, plus the
                // spread, for a sell), and break-even has fired if that best is far
                // enough. Reading it off the stop instead would call a trailed stop a
                // break-even, and starting again from the entry put the trailing stop
                // somewhere the backtest never had it.
                bfxTrade = order.getId();
                bfxBest = entry;
                if (!order.getLabel().equals(bfxBookedLabel)) {
                    List<IBar> since = history.getBars(instrument, this.period, OfferSide.BID, Filter.WEEKENDS,
                            history.getBarStart(this.period, order.getFillTime()), bar.getTime());
                    if (since != null) {
                        for (IBar b : since) {
                            if (b.getTime() >= bar.getTime()) continue;
                            double e = sign > 0 ? b.getHigh() : b.getLow();
                            if ((e - bfxBest) * sign > 0) bfxBest = e;
                        }
                    }
                }
                bfxBreakEven = ${p.breakEvenPips>0?"breakEvenPips > 0 && (bfxBest - entry) * sign / pip >= breakEvenPips":"false"};
            }
            // The bar that has just closed is the only new price the backtest saw, and
            // it reads its high and its low on the bid, as these are.
            double extreme = sign > 0 ? bar.getHigh() : bar.getLow();
            if ((extreme - bfxBest) * sign > 0) bfxBest = extreme;${E}${v}
            // Back to what JForex quotes: a sell's stop is triggered by the ask.
            moveStop(order, stop + spread, sign, bar.getClose() + spread);
        }
    }

    /** Puts the stop where the backtest has it. If the price is already past that
     *  level — the bar closed further from its best than the trailing distance —
     *  no broker takes that stop, and it closes now, at the market, at the next
     *  price. The backtest decides it with the next bar's opening price and closes
     *  there. \`market\` is the price the stop is triggered by: the bid for a
     *  buy, the ask for a sell. */
    private void moveStop(IOrder order, double stop, int sign, double market) throws JFException {
        // On the price grid, or the server refuses it: a stop trailed by ATR lies
        // anywhere between two steps.
        stop = bfxTick(stop, market);
        if (stop == order.getStopLossPrice()) return;
        if ((market - stop) * sign <= 0) {
            bfxClose("${h.PARA_QUE.stopAlcanzado}", order);
            order.waitForUpdate(2000, IOrder.State.CLOSED);
            return;
        }
        bfxSetStop("${h.PARA_QUE.stop}", order, stop);
    }${x}`:`    // --- No break-even and no trailing stop: the stop stays where it was placed ---

    private void manageOpenPositions(IBar bar) throws JFException { }`;return{alCerrar:T,funciones:`${I}

    /** The equity when the last bar was settled: what the account held when the
     *  next bar opened, before its stop or target could touch it. */
    private double equityAtBarEnd = Double.NaN;

    /** The day's limits stop new trades, and only new trades: an open one is still
     *  managed, and still closed by its rule, as in the backtest. */
    private boolean dayAllowsNewTrades() throws JFException {
${$}
    }
${m?`
    // ── The account cut-off ──────────────────────────────────────────────────
    // On the closed balance, as the backtest: noted at each closed trade, and
    // kept in a file in JForex's strategy folder, so a restart does not undo it.
    private double killPeak = Double.NaN;
    private int killStreak = 0;
    private long killWeek = Long.MIN_VALUE;
    private double killWeekStart = Double.NaN;
    private double killWeekPnl = 0;
    private boolean killHalted = false;

    private void noteForCutOff(double pnl) {
        killStreak = pnl < 0 ? killStreak + 1 : 0;
        killWeekPnl += pnl;
        if (Double.isNaN(killPeak) || bfxEquity > killPeak) killPeak = bfxEquity;
        if (!killHalted) {
            String why = null;
            if (killMaxDrawdownPct > 0 && killPeak > 0 && (killPeak - bfxEquity) / killPeak * 100.0 >= killMaxDrawdownPct) {
                why = String.format("the balance fell %.2f%% from its peak", (killPeak - bfxEquity) / killPeak * 100.0);
            } else if (killMaxConsecutiveLosses > 0 && killStreak >= killMaxConsecutiveLosses) {
                why = killStreak + " losing trades in a row";
            } else if (killMaxWeeklyLossPct > 0 && killWeekStart > 0 && -killWeekPnl / killWeekStart * 100.0 >= killMaxWeeklyLossPct) {
                why = String.format("this week's loss reached %.2f%%", -killWeekPnl / killWeekStart * 100.0);
            }
            if (why != null) {
                killHalted = true;
                console.getErr().println("ACCOUNT CUT-OFF (" + strategyName + "): " + why
                    + ". It opens nothing more until you set killSwitchReset and start it again.");
            }
        }
        saveCutOff();
    }

    private java.io.File cutOffFile() {
        return new java.io.File(context.getFilesDir(), "bfx-cutoff-" + strategyLabel() + "-" + instrument.name() + ".txt");
    }

    private void saveCutOff() {
        try (java.io.PrintWriter out = new java.io.PrintWriter(cutOffFile(), "UTF-8")) {
            out.println(killPeak);
            out.println(killStreak);
            out.println(killWeek);
            out.println(killWeekStart);
            out.println(killWeekPnl);
            out.println(killHalted);
        } catch (Exception e) {
            console.getErr().println("Could not keep the account cut-off (" + e.getMessage() + ").");
        }
    }

    private void loadCutOff() {
        killPeak = bfxEquity;
        killWeekStart = bfxEquity;
        java.io.File file = cutOffFile();
        if (killSwitchReset) {
            file.delete();
            console.getOut().println("Account cut-off reset: this strategy trades again. Set killSwitchReset back to false.");
            return;
        }
        if (!file.exists()) return;
        try {
            List<String> kept = java.nio.file.Files.readAllLines(file.toPath(), java.nio.charset.StandardCharsets.UTF_8);
            killPeak = Double.parseDouble(kept.get(0));
            killStreak = Integer.parseInt(kept.get(1));
            killWeek = Long.parseLong(kept.get(2));
            killWeekStart = Double.parseDouble(kept.get(3));
            killWeekPnl = Double.parseDouble(kept.get(4));
            killHalted = Boolean.parseBoolean(kept.get(5));
        } catch (Exception e) {
            console.getErr().println("Could not read the account cut-off (" + e.getMessage() + "): it starts afresh.");
        }
        if (killHalted) {
            console.getErr().println("Account cut-off: this strategy has tripped it and opens nothing more. "
                + "To resume, set killSwitchReset and start it again.");
        }
    }
`:""}${k?`
    /** Whether this is the first bar of this run: on it the day's count is read from
     *  the account, so that a restart does not forget what has been traded today. */
    private boolean bfxFirstBar = true;

    /** The trades this strategy entered on \`day\`, counted as the backtest counts
     *  them — on the day of the bar they entered on — from the orders the account
     *  still has open and those it closed today. */
    private int bfxTradesOn(long day, IBar bar) throws JFException {
        long from = day * 86400000L;
        long to = Math.max(context.getTime(), history.getNextBarStart(this.period, bar.getTime()));
        List<IOrder> orders = new ArrayList<IOrder>(engine.getOrders());
        List<IOrder> closed = history.getOrdersHistory(instrument, from, to);
        if (closed != null) orders.addAll(closed);
        int count = 0;
        for (IOrder order : orders) {
            if (!bfxOwns(order)) continue;
            IOrder.State state = order.getState();
            if (state != IOrder.State.FILLED && state != IOrder.State.CLOSED) continue;
            if (Math.floorDiv(bfxEntryBar(order), 86400000L) == day) count++;
        }
        return count;
    }
`:""}${k||_?`
    /** The start of the bar the backtest counts a trade from: the bar it filled on
     *  for an entry order, and the one before that at the market — it entered at
     *  that bar's close. The bar before is asked of the history, not subtracted:
     *  on Monday at 00:00 the bar before is Friday's. */
    private long bfxEntryBar(IOrder order) throws JFException {
        long time = history.getBarStart(this.period, order.getFillTime());${y?"":`
        List<IBar> fill = history.getBars(instrument, this.period, OfferSide.BID, Filter.WEEKENDS, 2, time, 0);
        if (fill != null && fill.size() == 2) time = fill.get(0).getTime();`}
        return time;
    }
`:""}
    /** Orders sent by this run: with the clock, it keeps every label unique, which
     *  JForex requires even when two orders go out in the same millisecond. */
    private int orderCount = 0;
${y?"":`
    private boolean openTrade(IEngine.OrderCommand cmd, double price) throws JFException {
        IOrder order = submitEntry(cmd, 0, price, false, 5);
${_?"        if (order != null) startClock(order.getLabel(), bfxBar, bfxBarTime);\n":""}        return order != null;
    }
`}
    /** Sends an entry: at the market (price 0) or an order left at \`price\`.
     *  \`level\` is where the backtest has it on its bid bars: the close of the signal
     *  bar for a market entry, the order's exact price for one left waiting (and
     *  \`asEntryOrder\` says the backtest fills it as such an order). */
    private IOrder submitEntry(IEngine.OrderCommand cmd, double price, double level, boolean asEntryOrder, double slippage) throws JFException {
        double pip = bfxPip;
        double spread = bfxSpread();
        if (Double.isNaN(spread)) {
            console.getErr().println("BotFactoryFX: no price for " + instrument + " yet, so no entry on this bar.");
            return null;
        }
        int sign = cmd.isLong() ? 1 : -1;
        // The backtest books a buy the spread above the bid level, where it pays the
        // ask, and a sell the spread below it, and measures stop and target from that
        // entry. A buy's are triggered by the bid: from the ask, as in the backtest. A
        // sell's are triggered by the ask: from the bid it sold at, which puts them
        // exactly where the backtest has them on its bid bars.
        double from = sign > 0 ? level + spread : level;
        // Each on the grid, away from the entry: measured from the exact level, as the
        // backtest measures them, and not from a price already rounded.
        double sl = bfxTick(from - ${"PIPS"===(0,t.modoDelStop)(e.risk)?"stopLossPips":"bfxSl"} * pip * sign, from);
        double tp = bfxTick(from + ${"PIPS"===(0,t.modoDelStop)(e.risk)?"takeProfitPips":"bfxTp"} * pip * sign, from);
        // The lots, at the price the backtest sizes them on: the close, for a market
        // entry; the entry it books, for an order it fills at its own price.
        double lots = bfxLots(asEntryOrder ? level + sign * spread : level);
        String label = strategyLabel() + "_" + System.currentTimeMillis() + "_" + (++orderCount);
        // JForex amounts are in MILLIONS of units of what is bought, not in lots:
        // the strategy's lots are the backtest's, bfxUnitsPerLot units each, so
        // they go out as lots x bfxUnitsPerLot / 1,000,000. Slippage 5 pips,
        // JForex's default, written out instead of inherited.
        IOrder order = bfxSubmit(price > 0 ? "${h.PARA_QUE.orden}" : "${h.PARA_QUE.entrada}", label, cmd,
                lots * bfxUnitsPerLot / 1000000.0, price, slippage, sl, tp, lots);
        if (order != null) bfxUnsettled.add(order);${eV(e)?`
        if (order != null) {
            bfxBookedLabel = label;
            bfxBooked = from;
        }`:""}${y?`
        if (order != null && asEntryOrder) {
            // Where it fills if it fills at its price, and where stop and target are
            // measured from: anchorToFill moves them if it fills elsewhere.
            bfxAnchorLabel = label;
            bfxAnchorExpected = (price > 0 ? price : level) + (sign > 0 ? spread : 0);
            bfxAnchorFrom = from;
        }`:""}
        return order;
    }

    /** The spread now: what a buy pays over the bid, in whole tenths of the pip this
     *  file measures in (see INSTRUMENT above). The backtest assumes a spread that
     *  never changes; this is the one of the moment, and it is rounded because the
     *  backtest works its own out as a number of pips times the pip (1.2 x 0.0001)
     *  while a subtraction of two prices lands a 1e-17 away from that: with the best
     *  price exactly break-even pips past the entry, the two would decide
     *  differently. NaN before the first price. */
    private double bfxSpread() throws JFException {
        ITick tick = history.getLastTick(instrument);
        if (tick == null) return Double.NaN;
        return Math.round((tick.getAsk() - tick.getBid()) / bfxPip * 10.0) / 10.0 * bfxPip;
    }

    /** A price as JForex takes it: on its 0.1-pip grid, or the server refuses the
     *  order. Not the nearest step: the one on the far side from \`from\` (the
     *  market, or the entry). The backtest does not round, and a level it has
     *  between two steps is then reached by the bars exactly when the backtest has
     *  it reached; only the price, less than a step away, can differ. A level
     *  within a billionth of its price from a step is on that step, as the
     *  backtest counts a touch: that is only the noise of the arithmetic. */
    private double bfxTick(double price, double from) {
        BigDecimal exact = BigDecimal.valueOf(price);
        int scale = instrument.getPipScale() + 1;
        double nearest = exact.setScale(scale, RoundingMode.HALF_UP).doubleValue();
        if (Math.abs(price - nearest) <= Math.abs(price) * 1e-9) return nearest;
        return exact.setScale(scale, price < from ? RoundingMode.FLOOR : RoundingMode.CEILING).doubleValue();
    }
${a?a.metodos:""}${y?function(e,r,o,i=null,a=!1){let s="STOP"===r.tipo,n=eV(e);return`${i?i.metodo:""}
    // --- The entry order, left waiting as the backtest leaves it ---

    /** The entry order in the market, or null. */
    private IOrder bfxEntryOrder = null;
    /** The last bar it may fill on: the one after the signal, plus its expiry. */
    private double bfxEntryLastBar = 0;

    /** Leaves the ${s?"stop":"limit"} order at the signal bar's close ${s?"plus (buy) or minus (sell)":"minus (buy) or plus (sell)"}
     *  the offset. Triggered by the bid, as the backtest's bid bars are. */
    private void placeEntryOrder(boolean isLong, double close${i?", double base":""}) throws JFException {
        double pip = bfxPip;
        // A stop goes with the move — above the close to buy — and a limit against it.
        boolean above = ${s?"isLong":"!isLong"};${i?`
        // From the level the strategy names (entryLevel): no value yet, or a level on the
        // wrong side of the close (a buy stop below it), and the backtest places no order.
        if (!(base > 0)) return;
        double exact = base + (above ? entryOffsetPips : -entryOffsetPips) * pip;
        boolean hasLevel = isLong ? ${i.largo} : ${i.corto};
        if (hasLevel && (above ? exact <= close : exact >= close)) return;`:`
        double exact = close + (above ? entryOffsetPips : -entryOffsetPips) * pip;`}
${a?`        // The stop and the target this entry takes, measured now (bfxDistancias).
        if (!bfxDistancias(exact)) return;
`:""}        // On the grid, away from the market: the bars reach it when they reach the exact level.
        double price = bfxTick(exact, close);
        IOrder order;
        if (above ? close >= price : close <= price) {
            // The market is already at the order's price. JForex does not say what its
            // server does with a conditional order that has already triggered; what it
            // would become is a market order, so that is what is sent. The backtest
            // fills it on the next bar, and so this counts it.
            order = submitEntry(isLong ? IEngine.OrderCommand.BUY : IEngine.OrderCommand.SELL, 0, exact, true, 5);
        } else {
            order = submitEntry(isLong ? IEngine.OrderCommand.${s?"BUYSTOP_BYBID":"BUYLIMIT_BYBID"} : IEngine.OrderCommand.${s?"SELLSTOP":"SELLLIMIT"}, price, exact, true, ${5*!!s});
        }
        if (order == null) return;
        bfxEntryOrder = order;
        bfxEntryLastBar = bfxBar + 1 + Math.max(0, entryExpiryBars);
    }

    /** Whether the entry order is still waiting after this bar. One that filled is
     *  now the trade: counted on this bar's day, and${o?" timed":""} from this bar. */
    private boolean checkEntryOrder() throws JFException {
        if (bfxEntryOrder == null) return false;
        IOrder.State state = bfxEntryOrder.getState();
        if (state == IOrder.State.FILLED || state == IOrder.State.CLOSED) {
            tradesToday++;${o?`
            if (state == IOrder.State.FILLED) startClock(bfxEntryOrder.getLabel(), bfxBar, bfxBarTime);`:""}
            bfxEntryOrder = null;
            return false;
        }
        // Waiting — or refused by the server, which the backtest never is: it had the
        // order waiting until its last bar and took no new signal meanwhile, and nor
        // does this.
        return true;
    }

    /** Cancels the entry order if the bar that has just closed was the last it
     *  could fill on, as the backtest drops it${o?` — or if the bar that starts now is in
     *  the closing window (bfxInClosingWindow): nothing opens in it`:""}. */
    private void expireEntryOrder(IBar bar) throws JFException {
        if (bfxBar + 1 <= bfxEntryLastBar${o?" && !bfxInClosingWindow(bar)":""}) return;
        if (bfxEntryOrder.getState() == IOrder.State.OPENED) {
            bfxClose("${h.PARA_QUE.quitar}", bfxEntryOrder);
            bfxEntryOrder.waitForUpdate(2000, IOrder.State.CANCELED, IOrder.State.FILLED);
        }
        // Filled at the very last moment: it is the trade, and the next bar counts it.
        IOrder.State state = bfxEntryOrder.getState();
        if (state != IOrder.State.FILLED && state != IOrder.State.CLOSED) bfxEntryOrder = null;
    }

    /** The last entry order sent: where it fills if it fills at its price (its
     *  price, plus the spread for a buy) and where its stop and target were
     *  measured from. */
    private String bfxAnchorLabel = null;
    private double bfxAnchorExpected = 0;
    private double bfxAnchorFrom = 0;

    /** The backtest measures the stop and the target from the price the order fills
     *  at${s?", which for a stop includes the slippage it assumes":""}. They went with the order, measured from its
     *  price; when JForex reports that it filled elsewhere${s?" — slippage, a gap —":", after a gap,"} they move by
     *  as much. With the slippage the backtest assumed, that is where it has them. */
    private void anchorToFill(IOrder order) throws JFException {
        if (order == null || bfxAnchorLabel == null || !bfxAnchorLabel.equals(order.getLabel())) return;
        bfxAnchorLabel = null;
        double moved = order.getOpenPrice() - bfxAnchorExpected;
        // At its price, within half a step of the price grid: nothing moves.
        if (Math.abs(moved) < bfxPip / 20) return;
        int sign = order.isLong() ? 1 : -1;
        double from = bfxAnchorFrom + moved;
        double sl = bfxTick(from - ${"PIPS"===(0,t.modoDelStop)(e.risk)?"stopLossPips":"bfxSl"} * bfxPip * sign, from);
        double tp = bfxTick(from + ${"PIPS"===(0,t.modoDelStop)(e.risk)?"takeProfitPips":"bfxTp"} * bfxPip * sign, from);${n?`
        // Break-even and the best price start from there too, as in the backtest.
        if (order.getLabel().equals(bfxBookedLabel)) bfxBooked = from;`:""}
        // What triggers them: the bid for a buy, the ask for a sell.
        ITick tick = history.getLastTick(instrument);
        double market = tick == null ? order.getOpenPrice() : sign > 0 ? tick.getBid() : tick.getAsk();
        if ((market - sl) * sign <= 0 || (tp - market) * sign <= 0) {
            // Already past one of them: the backtest has the trade closed. The nearest
            // a live account can come is now, at the market.
            bfxClose("${h.PARA_QUE.ajusteAlcanzado}", order);
            return;
        }
        // JForex limits how often each can change, but the stop and the target separately.
        if (sl != order.getStopLossPrice()) bfxSetStop("${h.PARA_QUE.ajuste}", order, sl);
        if (tp != order.getTakeProfitPrice()) bfxSetTarget("${h.PARA_QUE.ajuste}", order, tp);
    }

    /** The entry order a previous run left waiting, found when this one starts: the
     *  backtest keeps such an order until its last bar, so this run takes it over
     *  rather than cancelling it. A second one, which the backtest never has, goes. */
    private IOrder bfxLeftOrder = null;

    private void adoptLeftEntryOrder() throws JFException {
        for (IOrder order : engine.getOrders()) {
            if (!bfxOwns(order)) continue;
            if (order.getState() != IOrder.State.OPENED || !order.getOrderCommand().isConditional()) continue;
            if (bfxLeftOrder == null) bfxLeftOrder = order;
            else bfxClose("${h.PARA_QUE.quitar}", order);
        }
    }

    /** Takes it over on this run's first bar, when the bars can be counted: the
     *  backtest lets it fill from the bar after its signal and for entryExpiryBars
     *  bars more, and it was sent at the close of that signal bar, so the bars from
     *  then to this one say how many it has left. Its stop and target are the ones
     *  it carries, measured from its price. */
    private void takeOverEntryOrder(IBar bar) throws JFException {
        IOrder order = bfxLeftOrder;
        bfxLeftOrder = null;
        // Filled while this run was starting: it is the trade, and the day's count
        // has it. Cancelled or refused: there is nothing to take over.
        if (order.getState() != IOrder.State.OPENED) return;
        List<IBar> since = history.getBars(instrument, this.period, OfferSide.BID, Filter.WEEKENDS,
                history.getBarStart(this.period, order.getCreationTime()), bar.getTime());
        int bars = since == null ? 0 : since.size();
        bfxEntryOrder = order;
        // Its fill goes to the journal, as if this run had sent it.
        bfxPlaced.add(order.getLabel());
        bfxEntryLastBar = bfxBar + 1 + Math.max(0, entryExpiryBars) - bars;
        double spread = bfxSpread();
        bfxAnchorLabel = order.getLabel();
        bfxAnchorExpected = order.getOpenPrice() + (order.isLong() && !Double.isNaN(spread) ? spread : 0);
        bfxAnchorFrom = bfxAnchorExpected;${a?`
        // The stop and the target it was sent with, as distances from its price.
        bfxSl = Math.abs(order.getOpenPrice() - order.getStopLossPrice()) / bfxPip;
        bfxTp = Math.abs(order.getTakeProfitPrice() - order.getOpenPrice()) / bfxPip;`:""}
    }
`}(e,g,_,i,null!==a):""}${_?function(e,t=!1){let r="MARKET"===e.tipo;return`
    // --- Closing on the clock, as the backtest does ---

    /** The trade the clock is timing: its label, its entry bar's number and start. */
    private String bfxClockTrade = null;
    private long bfxClockBar = 0;
    private long bfxClockTime = 0;

    private void startClock(String label, long bar, long time) {
        bfxClockTrade = label;
        bfxClockBar = bar;
        bfxClockTime = time;
    }

    /** Closes at the market, at this bar's close, what has been open too long. */
    private void closeOnTime(IBar bar) throws JFException {
        for (IOrder order : engine.getOrders()) {
            if (!bfxOwns(order)) continue;
            if (order.getState() != IOrder.State.FILLED) continue;
            if (!order.getLabel().equals(bfxClockTrade)) {
                // Open without this run having seen it enter: the strategy was restarted.
                // Its entry bar is the one ${r?"before the one it filled on — that bar's close decided it":"it filled on"} (bfxEntryBar).
                long time = bfxEntryBar(order);
                List<IBar> since = history.getBars(instrument, this.period, OfferSide.BID, Filter.WEEKENDS, time, bar.getTime());
                startClock(order.getLabel(), bfxBar - (since == null || since.isEmpty() ? 0 : since.size() - 1), time);
            }
            long bars = bfxBar - bfxClockBar;
            double minutes = (bar.getTime() - bfxClockTime) / 60000.0;
            boolean byBars = maxBarsInTrade > 0 && bars >= maxBarsInTrade;
            boolean byMinutes = maxMinutesInTrade > 0 && minutes >= maxMinutesInTrade;
            // The closing hour${t?" and the Friday close":""}: by the bar that starts now (bfxInClosingWindow).
            boolean byClock = bfxInClosingWindow(bar);
            if (byBars || byMinutes || byClock) {
                bfxClose("${h.PARA_QUE.tiempo}", order);
                order.waitForUpdate(2000, IOrder.State.CLOSED);
            }
        }
    }

    /** The closing window (15-12-2026), BEFORE the gap the closing hour${t?" and the Friday\n     *  close are":" is"} there to avoid: the bar that starts when this one closes,
     *  on its own clock (UTC) and length, with no price it has not had. Any part of it
     *  between closeAtHourUtc and the next hour${t?", or ending after closeOnFridayHourUtc on its\n     *  week's Friday — a weekend bar too —,":""} puts it in. In it nothing is open: what is
     *  open closes at the market, nothing new opens and a waiting entry order is
     *  cancelled, as in the backtest. */
    private boolean bfxInClosingWindow(IBar closed) throws JFException {
        long next = history.getNextBarStart(this.period, closed.getTime());
        double start = next;
        double length = history.getNextBarStart(this.period, next) - next;
        if (closeAtHourUtc >= 0 && closeAtHourUtc <= 23 && closeAtHourUtc == Math.floor(closeAtHourUtc)) {
            double inDay = start - Math.floor(start / 86400000.0) * 86400000.0;
            double from = closeAtHourUtc * 3600000.0;
            // That day's hour, or the next day's for a bar that runs past midnight.
            if ((inDay < from + 3600000.0 && from < inDay + length) || from + 86400000.0 < inDay + length) return true;
        }${t?`
        if (closeOnFridayHourUtc >= 0 && closeOnFridayHourUtc <= 23 && closeOnFridayHourUtc == Math.floor(closeOnFridayHourUtc)) {
            // Milliseconds since Monday 00:00 UTC: 1 January 1970 was a Thursday.
            double inWeek = start + 3 * 86400000.0 - Math.floor((start + 3 * 86400000.0) / 604800000.0) * 604800000.0;
            if (inWeek + length > 4 * 86400000.0 + closeOnFridayHourUtc * 3600000.0) return true;
        }`:""}
        return false;
    }
`}(g,null!==e9(e.mm.closeOnFridayHourUtc)):""}${t_(e)}${d="KELLY"===tw(n=e)&&(0,s.looksLikeCurrencyPair)(n.symbol),`
    // --- Equity, as the backtest counts it ---

    /** The account's equity when the strategy started, plus the result of every
     *  trade it has closed since: what the backtest sizes on and the day's loss
     *  limit reads. */
    private double bfxEquity = Double.NaN;
    /** Orders sent by this run whose result is not in bfxEquity yet. */
    private final List<IOrder> bfxUnsettled = new ArrayList<IOrder>();${d?`
    /** Trades won and lost since the strategy started, and what they won and lost.
     *  One that makes exactly nothing is neither, as in the backtest. */
    private int bfxWins = 0;
    private int bfxLosses = 0;
    private double bfxWon = 0;
    private double bfxLost = 0;`:""}

    /** Adds to the equity${d?" and to the Kelly counts":""} every trade closed since the last look. */
    private void settleClosedTrades() throws JFException {
        for (Iterator<IOrder> it = bfxUnsettled.iterator(); it.hasNext(); ) {
            IOrder order = it.next();
            IOrder.State state = order.getState();
            if (state == IOrder.State.CANCELED) {
                it.remove();
                continue;
            }
            if (state != IOrder.State.CLOSED) continue;
            it.remove();
            double pnl = bfxResult(order) - order.getCommission();
            bfxEquity += pnl;${(0,t.llevaCorteDeCuenta)(n.mm)?`
            noteForCutOff(pnl);`:""}${d?`
            if (pnl > 0) {
                bfxWins++;
                bfxWon += pnl;
            } else if (pnl < 0) {
                bfxLosses++;
                bfxLost += -pnl;
            }`:""}
        }
    }

    /** A closed trade's result as the backtest counts it: the price it moved times
     *  the units it traded, in dollars — divided by the closing price when the
     *  dollar is the base — and then in the account's currency. On a pair without
     *  the dollar the backtest counts the quote currency as if it were dollars,
     *  and so does this: JForex's own figure, converted at the day's rate, would
     *  size the next trades on another equity. */
    private double bfxResult(IOrder order) throws JFException {
        double close = order.getClosePrice();
        double units = order.getOriginalAmount() * 1000000.0;
        double moved = (close - order.getOpenPrice()) * (order.isLong() ? 1 : -1) * units;
        return (bfxDollarBase && close > 0 ? moved / close : moved) * bfxDollarsToAccount();
    }
`}${c=tw(l=e),u="PIPS"===(0,t.modoDelStop)(l.risk)?"stopLossPips":"bfxSl",f="FIXED_LOT"===c?"        return Math.min(lotSize, bfxAffordableLots(price));":`        double pipValue = bfxPipValuePerLot(price);
        if (!(${u} > 0) || !(pipValue > 0)) return 0.01;
${"KELLY"===c?`        double riskAmount;
        int closed = bfxWins + bfxLosses;
        if (closed < 20 || bfxWins == 0 || bfxLosses == 0) {
            // Too few trades to estimate an edge: the risk-percent size, as in the backtest.
            riskAmount = bfxEquity * (riskPerTradePct / 100.0);
        } else {
            double winRate = (double) bfxWins / closed;
            double avgWin = bfxWon / bfxWins;
            double avgLoss = bfxLost / bfxLosses;
            double payoff = avgLoss == 0 ? avgWin : avgWin / avgLoss;
            double kelly = payoff == 0 ? 0 : winRate - (1 - winRate) / payoff;
            riskAmount = bfxEquity * Math.min(Math.max(kelly, 0.01), 0.25);
        }`:"        double riskAmount = bfxEquity * (riskPerTradePct / 100.0);"}
        return Math.min(bfxRoundLot(riskAmount / (${u} * pipValue)), bfxAffordableLots(price));`,`
    // --- The size of each trade, as the backtest computes it ---

    /** The lots for a trade entering at this price, by the backtest's formula${"FIXED_LOT"===c?": the fixed\n     *  lot, capped":""}. */
    private double bfxLots(double price) throws JFException {
        settleClosedTrades();
${f}
    }${"FIXED_LOT"===c?"":`

    private static double bfxRoundLot(double lots) {
        return Math.max(0.01, Math.round(lots * 100) / 100.0);
    }`}

    /** The most lots the equity could margin at bfxLeverage, the backtest's leverage —
     *  or at the account's own, if that is lower. */
    private double bfxAffordableLots(double price) throws JFException {
        double leverage = bfxLeverage;
        double account = context.getAccount().getLeverage();
        if (account > 0 && account < leverage) leverage = account;
        if (!(price > 0) || !(bfxEquity > 0)) return 0.01;
        double marginPerLot = bfxNotionalPerLot(price) / leverage;
        if (!(marginPerLot > 0)) return 0.01;
        return Math.max(0.01, Math.floor((bfxEquity / marginPerLot) * 100) / 100.0);
    }
${"FIXED_LOT"===c?"":`
    /** One pip on one lot, valued as the backtest values it. */
    private double bfxPipValuePerLot(double price) throws JFException {
        double flat = bfxPip * bfxUnitsPerLot;
        return (bfxDollarBase && price > 0 ? flat / price : flat) * bfxDollarsToAccount();
    }
`}
    /** One lot's worth, as the backtest counts it for the margin: in dollars when the
     *  dollar is the base (USD/JPY), its units times the price otherwise. */
    private double bfxNotionalPerLot(double price) throws JFException {
        return (bfxDollarBase ? bfxUnitsPerLot : bfxUnitsPerLot * price) * bfxDollarsToAccount();
    }

    /** The backtest counts in US dollars. On an account in another currency the
     *  dollar figures are converted at JForex's rate; on a dollar account, not at all. */
    private double bfxDollarsToAccount() throws JFException {
        ICurrency account = context.getAccount().getAccountCurrency();
        if (account == null || "USD".equals(account.getCurrencyCode())) return 1.0;
        return context.getUtils().getRate(JFCurrency.getInstance("USD"), account);
    }
`}
    /** Whether an order is this strategy's: IEngine.getOrders returns every order
     *  on the account, whatever strategy sent it and on whatever instrument. Each
     *  label is strategyLabel(), "_", the time and a count, so the "_" is what
     *  keeps a longer number that starts like this one out. */
    private boolean bfxOwns(IOrder order) {
        return order.getInstrument() == instrument && order.getLabel().startsWith(strategyLabel() + "_");
    }

    private void closeAllPositions(String reason) throws JFException {
        for (IOrder order : engine.getOrders()) {
            if (!bfxOwns(order)) continue;
            if (order.getState() == IOrder.State.FILLED) {
                bfxClose(reason, order);
                // close() only sends the request. Waiting for it lets the entry below
                // see the account flat, as the backtest is when it re-enters on this bar.
                order.waitForUpdate(2000, IOrder.State.CLOSED);
            }
        }
    }

    /** This strategy's position, filled or on its way: the backtest holds one at a time. */
    private int countPositions() throws JFException {
        int count = 0;
        for (IOrder order : engine.getOrders()) {
            if (!bfxOwns(order)) continue;
            IOrder.State state = order.getState();
            if (state == IOrder.State.CREATED || state == IOrder.State.OPENED || state == IOrder.State.FILLED) count++;
        }
        return count;
    }`}}(e,O?"bidBar, null, null":"bidBar, prevBar, prev2Bar",O,$,E);return`${eo(r)}package jforex;

import com.dukascopy.api.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
${null===M&&!e7(e)?"":"import java.util.Calendar;\n"}import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Set;
${null===M&&!e7(e)?"":"import java.util.TimeZone;\n"}
/**
 * ${y} — generated by BotFactoryFX (www.botfactoryfx.com)
 *
 * Strategy: ${tb(e.name)}
 * Symbol:   ${tb(e.symbol)}
 * Timeframe: ${tb(e.timeframe)}
 *
 * LONG:  ${tb(eL(e.entryLong))}
 * SHORT: ${tb(eL(e.entryShort))}
 *
${X}${R}${ez(e," * ")}
${function(e,r){let o=[],i=e=>{o.push(" *"),o.push(...tm(e," * "," * "))};i("SPREAD: the backtest reads bid bars. A buy pays the ask, the spread above the bid: the backtest books it there and measures its stop and target from that price, and the bid triggers them. A sell sells at the bid, and the ask triggers its stop, its target, its break-even and its trailing stop; the backtest books it the spread below the bid and reads the bid, which puts every level in the same place. This file reads the spread of the moment when it enters and at each bar's close; the backtest assumed one that never changes."),i("PRICES go to JForex on its 0.1-pip grid, as its server requires: the stop, the target, the entry order and each move of the stop. The backtest does not round, so a level it has between two steps (a trailing stop in ATR, a distance in fractions of a pip) goes on the step beyond it, away from the market: the bars reach it on the same bar as the backtest's, and it fills less than a step away."),eV(e)&&i("STOP BEHIND THE PRICE: when break-even or the trailing stop moves the stop to a level the bar has already closed beyond, no broker takes that stop. This file closes the trade at the market then, and it fills at the next price. The backtest decides it with the next bar's opening price instead, and closes there: the same unless the market opens back on the right side of the stop, where the backtest keeps the trade with its stop in place. A trailing stop tighter than a bar's usual pullback does this often.");let a=tg(e);if("MARKET"!==a.tipo){let e="STOP"===a.tipo,t=Math.floor(Math.max(0,a.expiryBars))+1;i(`ENTRY: a ${e?"stop":"limit"} order, as the backtest ran it. On the signal it leaves a buy ${e?"stop":"limit"} ${a.offsetPips} pips ${e?"above":"below"} the close of the signal bar (a sell ${e?"stop":"limit"} the same distance ${e?"below":"above"}), triggered by the bid like the backtest's bid bars. It may fill during the next ${t} bar${1===t?"":"s"} and is cancelled at the close of the last one if untouched. While it waits no new signal is taken, and the trade counts from the bar it fills on. Stop and target are measured from where the order fills, as the backtest measures them from the entry it books: the order's price, plus the spread for a buy`+(e?", plus the slippage it assumes for a stop":"")+". They go with the order, measured from its price, and when JForex reports the fill they move by as much as it "+`landed elsewhere${e?" — slippage, or a gap":", after a gap"}.`+(e?" The size goes with the order, worked out at its price and the spread; the backtest adds the slippage it assumes, which can round a size to another 0.01 lot.":"")),i("WHAT DIFFERS FROM THE BACKTEST: when the market jumps past a waiting order while trading, the backtest fills it at its own price. "+(e?"A real stop fills at the market then, which after a gap is worse, within the 5 pips of slippage this file allows.":"A real limit fills at its price or better, which after a gap is better.")+" After the market was closed, or on the bar right after the order goes in, the backtest fills it at the opening too, as a broker does. An order whose price the market has already reached when the bar closes (an offset of 0) goes in at the market: JForex does not document what its server does with such an order, and a market order is what it would become.")}let n=ty(e);if(n){let t=[];n.velas>0&&t.push(`once it has been open for ${n.velas} bars`),n.minutos>0&&t.push(`once ${n.minutos} minutes have passed from the start of the bar it entered on`),t.length>0&&i(`TIME EXITS: it closes at the market at the close of a bar ${t.join(", or ")}, counted as the backtest counts them and only after the stop, the target and the exit rule have had their turn.`),(null!==e9(n.hora)||null!==n.viernes)&&i(`THE CLOSING WINDOW: it closes ${[null!==e9(n.hora)?`before ${n.hora}:00 UTC every day`:"",null!==n.viernes?`on Friday before ${n.viernes}:00 UTC, opening nothing until Monday`:""].filter(Boolean).join(", and ")}: before the gap that follows, the night or the weekend. When a bar closes, the strategy reads the bar that starts then, on its own clock and length: if it reaches that hour, what is open closes at the market, nothing new opens and a waiting entry order is cancelled, as in the backtest. On H1 that is the bar that opens at that hour; on H4 or D1, the bar that holds it, so the trade closes at its open, before the hour; on D1 every bar reaches every hour, and the closing hour leaves the strategy without trades. The bar that starts then is the one JForex's clock gives (getNextBarStart): if the market is closed between the two bars and the reopening falls at another hour of the day, the strategy reads that hour, and the backtest the reopening's.`+(null!==n.viernes?" If the market closes before the Friday hour, no bar of the session reaches it: the strategy may enter on the signal of the week's last bar and hold the trade over the weekend, which the backtest does not. Pick an hour while the market is open.":"")+(void 0!==e.entry&&"MARKET"!==e.entry.kind?" If the bar of the window opens already past a waiting order's level, Dukascopy fills it on that first tick, before the strategy can cancel it, and the strategy closes it at once: a trade of costs only, that the backtest does not have.":""))}let l=tw(e),d=(0,s.looksLikeCurrencyPair)(e.symbol),h=e.symbol.toUpperCase().replace(/[^A-Z]/g,""),c=1===r.unidades,u=!d&&h.startsWith("XAU")?`troy ounce${c?"":"s"} of gold`:!d&&h.startsWith("XAG")?`troy ounce${c?"":"s"} of silver`:`unit${c?"":"s"} of ${h.slice(0,3)}`;i(`INSTRUMENT, as the backtest measured it: a pip is ${r.pip} and a lot is ${r.unidades.toLocaleString("en-US")} ${u}. Every distance in pips in this file is in those pips, whatever JForex calls a pip on ${e.symbol}. JForex counts amounts in millions of units, so one lot goes out as ${Number((r.unidades/1e6).toPrecision(12))}.`);let f=`at most what ${r.apalancamiento}:1 leverage allows on that equity (less if your account's leverage is lower)`;i("FIXED_LOT"===l?`SIZE: ${e.lotSize} lots, fixed, and ${f}, as the backtest capped it.`:"RISK_PERCENT"===l?`SIZE: the lots that lose ${e.risk.riskPerTradePct}% of equity if the stop is hit — equity x ${e.risk.riskPerTradePct}% / (stop pips x the value of a pip on one lot) — rounded to 0.01 lot, at least 0.01, and ${f}. The backtest's formula.`:`SIZE: Kelly, as the backtest sizes it. Until 20 trades have closed, with at least one win and one loss, it risks ${e.risk.riskPerTradePct}% of equity at the stop. From then on it risks the Kelly fraction of the trades closed so far (win rate - loss rate / payoff), kept between 1% and 25% of equity. Rounded to 0.01 lot, at least 0.01, and ${f}. The count starts when the strategy starts: a restart begins it again.`);let p=r.unidades.toLocaleString("en-US"),b=h.slice(3,6),m=d&&!r.dolarBase&&"USD"!==b;i("EQUITY is counted as the backtest counts it: the account's equity when the strategy starts, plus the result of each trade it closes, and each trade's result is the price it moved times the units it traded"+(r.dolarBase?", divided by the closing price, the dollar being the base":"")+", not the figure JForex reports. "+(m?`On ${e.symbol} the backtest counts the ${b} as if it were dollars, and so does this file, so that it sizes its trades and stops for the day as the backtest did; what the account really makes is that figure converted at the day's rate. `:"")+"JForex refreshes its own equity only every few seconds, too late for a trade that opens right after another closes. Deposits, withdrawals and other strategies' trades count from the next start. "+("FIXED_LOT"===l?"A lot is valued for the margin":"A pip on one lot is valued")+" as the backtest values it: "+("FIXED_LOT"===l?r.dolarBase?`${p} dollars, the dollar being the base`:c?"the price":`${p} times the price`:`${r.pip} x ${p}${r.dolarBase?", divided by the price, the dollar being the base":""}`)+(m?", as if it were quoted in dollars":"")+". On an account in another currency that value is converted at JForex's rate."),(0,t.llevaCorteDeCuenta)(e.mm)&&i("ACCOUNT CUT-OFF: once the balance falls killMaxDrawdownPct from its peak, or killMaxConsecutiveLosses trades in a row lose, or this UTC week's loss (from Monday 00:00 UTC) reaches killMaxWeeklyLossPct of the equity the week opened with, this strategy opens nothing more — and it stays that way when it is started again, until you set killSwitchReset, start it, and set it back. It is measured on the closed balance, as in the backtest, and checked when the strategy is flat, so nothing is open or waiting when it trips.");let g=["the trade it has open, whose stop and target are at the broker"];eV(e)&&g.push("its break-even and its trailing stop, measured from the best price its bars have reached since it filled"),e.mm.maxTradesPerDay>0&&g.push("the trades it entered today, which still count for the day's limit"),"MARKET"!==a.tipo&&g.push("an entry order still waiting, with the bars it has left"),n&&g.push("the clock, counted from the bar the open trade entered on"),(0,t.llevaCorteDeCuenta)(e.mm)&&g.push("the account cut-off — its peak, its week and whether it has tripped — kept in a file in JForex's strategy folder");let y=["its equity is the account's when it starts again, so a deposit or another strategy's trades count from there"];return e.mm.maxDailyLossPct>0&&y.push("the day's loss counts from the restart, not from the start of the day"),i(`RESTART: stopped and started again, it takes over what it left in the account: ${g.join("; ")}. What it cannot take over: ${y.join("; ")}.`),o.length>0?`${o.join("\n")}
`:""}(e,g)} */
public class ${y} implements IStrategy {

    private IEngine engine;
    private IConsole console;
    private IHistory history;
    private IIndicators indicators;
    private IContext context;

    @Configurable("Strategy name")     public String strategyName    = "${e.name.replace(/"/g,"'")}";
${"FIXED_LOT"===D?`    @Configurable("Lot size")          public double lotSize          = ${e.lotSize};
`:""}${function(e){let r=e.risk,o=(0,t.modoDelStop)(r);if("PIPS"===o)return`    @Configurable("Stop loss (pips)")  public double stopLossPips     = ${r.stopLossPips};
    @Configurable("Take profit (pips)")public double takeProfitPips   = ${r.takeProfitPips};`;if("ATR"===o){let e=Math.max(1,Math.floor(r.stopAtrPeriod??14));return`    @Configurable("Stop loss (x ATR(${e}))")  public double stopLossAtr     = ${r.stopLossFactor??0};
    @Configurable("Take profit (x ATR(${e}))")public double takeProfitAtr   = ${r.takeProfitFactor??0};`}return`    @Configurable("Stop loss (% of price)")  public double stopLossPct     = ${r.stopLossFactor??0};
    @Configurable("Take profit (% of price)")public double takeProfitPct   = ${r.takeProfitFactor??0};`}(e)}
${"FIXED_LOT"===D?"":`    // Sizing: ${"KELLY"===D?"Kelly, with this risk until 20 trades have closed":"this share of equity lost if the stop is hit"}, as the backtest sized it.
    @Configurable("Risk per trade %")  public double riskPerTradePct  = ${e.risk.riskPerTradePct};
`}${"MARKET"===N.tipo?"":`    // The entry order: a ${"STOP"===N.tipo?"stop":"limit"}, fixed when this file was written. Distance and
    // life are the numbers the backtest ran with; change one and you are trading a
    // strategy nobody measured.
    @Configurable("Entry order offset (pips)")    public double entryOffsetPips = ${N.offsetPips};
    @Configurable("Entry order expiry (bars)")    public double entryExpiryBars = ${N.expiryBars};
`}${null===M?"":`    // Time exits: the numbers the backtest ran with.
    @Configurable("Max bars in trade (0=off)")    public double maxBarsInTrade    = ${M.velas};
    @Configurable("Max minutes in trade (0=off)") public double maxMinutesInTrade = ${M.minutos};
    @Configurable("Close before hour UTC (-1=off)")   public double closeAtHourUtc    = ${M.hora??-1};${null!==M.viernes?`
    @Configurable("Close on Friday before hour UTC, and at the weekend (-1=off)") public double closeOnFridayHourUtc = ${M.viernes};`:""}
`}${e7(e)?`    // Trading hours: new trades only on the signal of a bar opening in [from, to), UTC.
    @Configurable("Trading hours from UTC")       public double tradeFromHourUtc  = ${e7(e).desde};
    @Configurable("Trading hours to UTC")         public double tradeToHourUtc    = ${e7(e).hasta};
`:""}${v?`    // Break-even, trailing stop and daily limits: the numbers the backtest ran with.
    // Change one and you are trading a strategy nobody measured. Trailing stop
    // mode: ${"ATR"===e.mm.trailingStopMode?"ATR (distance = ATR x multiplier)":"fixed pips"}, fixed when this file was written.
    @Configurable("Trailing stop (pips, 0=off)") public double trailingStopPips     = ${e.mm.trailingStopPips};
    @Configurable("Trailing ATR period")           public int    trailingStopAtrPeriod = ${e.mm.trailingStopAtrPeriod};
    @Configurable("Trailing ATR multiplier")       public double trailingStopAtrMult  = ${e.mm.trailingStopAtrMultiplier};
    @Configurable("Break-even (pips, 0=off)")    public double breakEvenPips    = ${e.mm.breakEvenPips};
    @Configurable("Max daily loss % (0=off)")     public double maxDailyLossPct  = ${e.mm.maxDailyLossPct};
    @Configurable("Max trades per day (0=unlim)") public int    maxTradesPerDay  = ${e.mm.maxTradesPerDay};
${(0,t.llevaCorteDeCuenta)(e.mm)?`    // The account cut-off: once it trips, nothing new until killSwitchReset. See the header.
    @Configurable("Cut-off: balance fall from peak % (0=off)") public double  killMaxDrawdownPct       = ${e.mm.killMaxDrawdownPct??0};
    @Configurable("Cut-off: losing trades in a row (0=off)")   public int     killMaxConsecutiveLosses = ${e.mm.killMaxConsecutiveLosses??0};
    @Configurable("Cut-off: this week's loss % (0=off)")       public double  killMaxWeeklyLossPct     = ${e.mm.killMaxWeeklyLossPct??0};
    @Configurable("Cut-off: reset it when starting")           public boolean killSwitchReset          = false;
`:""}`:""}    @Configurable("Instrument")        public Instrument instrument = ${x.expr};
${K}
${P.length>0?`
    // --- Other series this strategy reads (never traded) ---
${W}`:""}${A?`
    /** When the chart bar being evaluated closed. ${O?"Every series, the chart's included, is":"The other series are"} read as ${O?"it":"they"} stood then. */
    private long evalTime = -1;
`:""}
    // The instrument as the backtest measured it (see INSTRUMENT above): its pip, the
    // units in one of its lots, whether the dollar is the base, and the leverage it
    // capped the size at. Part of the measurement, not settings.
    private final double bfxPip = ${tT(g.pip)};
    private final double bfxUnitsPerLot = ${tT(g.unidades)};
    private final boolean bfxDollarBase = ${g.dolarBase};
    private final double bfxLeverage = ${tT(g.apalancamiento)};

    private int tradesToday = 0;
    /** The UTC date of the bar being decided, in days since 1970. */
    private long currentDay = -1;
    private double dayStartEquity = 0;
${C?`    /** Chart bars seen since the strategy started${null!==M?", and the start of the last one":""}. */
    private long bfxBar = 0;
${null!==M?"    private long bfxBarTime = 0;\n":""}`:""}${H?"    private boolean ready = false;\n":""}    /** The start of every label this strategy gives its orders: "BFX_" and its
     *  magic number, the same one the MetaTrader robot of this strategy uses. It
     *  comes from the strategy itself, not from its name: renamed, it still
     *  knows its orders. Give a second copy on the same account another one. */
    @Configurable("Magic number") public int magicNumber = ${(0,d.magicDe)(e.id)};
    private String strategyLabel() {
        return "BFX_" + magicNumber;
    }

    @Override
    public void onStart(IContext context) throws JFException {
        this.engine = context.getEngine();
        this.console = context.getConsole();
        this.history = context.getHistory();
        this.indicators = context.getIndicators();
        this.context = context;
        // The equity the backtest starts from: the account's, open trades aside —
        // and a trade this strategy left open counts when it closes.
        this.bfxEquity = context.getAccount().getBaseEquity();
        for (IOrder order : engine.getOrders()) {
            if (bfxOwns(order)) bfxUnsettled.add(order);
        }
        this.dayStartEquity = bfxEquity;${(0,t.llevaCorteDeCuenta)(e.mm)?`
        // The account cut-off, as it was left: see loadCutOff.
        loadCutOff();`:""}
        // The journal and the heartbeat (see bfxStartJournal): the balance it starts
        // from, and that it is here.
        bfxStartJournal();
        bfxJournalStart();
        bfxBeat(true);
        // The day is the one of the first bar this run decides, not the one it starts
        // in: at the turn of a day the bar that has just closed is still yesterday's.
        this.currentDay = -1;
${U}${"MARKET"===N.tipo?"":"        adoptLeftEntryOrder();\n"}        // JForex only keeps data flowing for the instruments a strategy subscribes to.
        Set<Instrument> instruments = new HashSet<Instrument>(context.getSubscribedInstruments());
        instruments.add(instrument);
${P.map(e=>`        instruments.add(${e.inst});
`).join("")}        context.setSubscribedInstruments(instruments, true);
${j}${H?"        ready = true;\n":""}        console.getOut().println("BotFactoryFX strategy started: " + strategyName);
    }

    @Override
    public void onAccount(IAccount account) throws JFException { }

    @Override
    public void onMessage(IMessage message) throws JFException {
        // What JForex answered about an order this robot sent, to the journal (bfxAnswer).
        bfxAnswer(message);${"MARKET"===N.tipo?"":`
        // The entry order has filled: its stop and target go to where it filled.
        if (message.getType() == IMessage.Type.ORDER_FILL_OK) anchorToFill(message.getOrder());`}
    }

    @Override
    public void onStop() throws JFException {
        // What JForex has not answered goes to the journal as sent; and the heartbeat
        // goes, as in MetaTrader when a robot is taken off its chart.
        bfxUnanswered(true);
        bfxStopBeating();
        console.getOut().println("BotFactoryFX strategy stopped.");
    }

    @Override
    public void onTick(Instrument instrument, ITick tick) throws JFException {
        // The time of the last price, for the heartbeat, which is written when
        // something arrives (bfxBeat).
        if (instrument == this.instrument) bfxLastPrice = tick.getTime();
        bfxBeat(false);
        bfxUnanswered(false);
    }

${q}
${V.alCerrar}    }

    // --- Entry condition evaluators (generated from BotFactoryFX rules) ---

${w}

${S}

${T}

${V.funciones}${a="MARKET"!==N.tipo,n=(0,t.llevaCorteDeCuenta)(e.mm),l=eV(e),p=h.CODIGOS_JFOREX,`

    // ── What BotFactoryFX reads: the heartbeat and the journal ───────────────────
    //
    // Small files in JForex's own files folder (the one a strategy reads and writes
    // without full access), under BotFactoryFX: a heartbeat that says which robot this
    // is, the bar it last decided and the time of the last price it saw, rewritten when
    // a price or a bar arrives; and a journal, a file a month, with every bar it decides
    // (its close as it saw it, what the exit, long and short rules said and, if it did
    // not enter, why) and every order it sends, written when JForex answers it.
    // BotFactoryFX reads them next to the backtest on the same bars. Nothing is sent
    // anywhere, nothing waits for anything, and nothing is written in the Historical
    // Tester.

    /** BotFactoryFX's folder in JForex's files folder; null in the Historical Tester. */
    private java.io.File bfxFolder = null;
    /** When the heartbeat was last written, by this computer's clock. */
    private long bfxBeatAt = 0;
    /** The time of the last price of this robot's instrument. */
    private long bfxLastPrice = 0;
    /** The start of the last bar this robot decided. */
    private long bfxDecided = 0;
    /** The bar the orders being sent belong to: the one just decided, or the one forming. */
    private long bfxBarSent = 0;

    /** An order sent and not yet answered: what for, its bar, when, its side and what was asked. */
    private static final class BfxSent {
        final String what;
        final long bar;
        final long at;
        final int side;
        final double lots;
        final double asked;
        final double sl;
        final double tp;
        /** For a change: whether it moved the target (true) or the stop (false). */
        final boolean target;

        BfxSent(String what, long bar, long at, int side, double lots, double asked, double sl, double tp, boolean target) {
            this.what = what;
            this.bar = bar;
            this.at = at;
            this.side = side;
            this.lots = lots;
            this.asked = asked;
            this.sl = sl;
            this.tp = tp;
            this.target = target;
        }
    }

    /** The orders waiting for JForex's answer, by label, oldest first. */
    private final java.util.Map<String, java.util.ArrayDeque<BfxSent>> bfxWaiting =
            new java.util.HashMap<String, java.util.ArrayDeque<BfxSent>>();
${a?`    /** The labels of the entry orders left waiting: their fill goes to the journal too. */
    private final java.util.Set<String> bfxPlaced = new java.util.HashSet<String>();
`:""}
    private void bfxStartJournal() {
        if (engine.getType() == IEngine.Type.TEST) return;
        try {
            java.io.File folder = new java.io.File(context.getFilesDir(), "BotFactoryFX");
            new java.io.File(folder, "robots").mkdirs();
            new java.io.File(folder, "${h.DIARIO_CARPETA}").mkdirs();
            bfxFolder = folder;
        } catch (Exception e) {
            console.getErr().println("BotFactoryFX: no journal and no heartbeat (" + e.getMessage() + ").");
        }
    }

    /** A number as the journal writes it: with a point and these decimals, whatever the computer's language. */
    private static String bfxNum(double x, int decimals) {
        if (Double.isNaN(x) || Double.isInfinite(x)) return "0";
        return BigDecimal.valueOf(x).setScale(decimals, RoundingMode.HALF_UP).toPlainString();
    }

    /** A price's decimals: JForex's grid, a tenth of the pip. */
    private int bfxDigits() {
        return instrument.getPipScale() + 1;
    }

    /** The strategy's name as one line: the journal and the heartbeat are lines. */
    private String bfxName() {
        return strategyName.replace('\\n', ' ').replace('\\r', ' ');
    }

    private java.io.File bfxBeatFile() {
        return new java.io.File(new java.io.File(bfxFolder, "robots"), instrument.name() + "_" + magicNumber + ".txt");
    }

    /** Rewrites the heartbeat: always when now is true, otherwise at most every 30 seconds. */
    private void bfxBeat(boolean now) {
        if (bfxFolder == null || instrument == null) return;
        long t = System.currentTimeMillis();
        if (!now && t - bfxBeatAt < 30000) return;
        bfxBeatAt = t;
        String text = "symbol=" + instrument.name() + "\\n"
                + "magic=" + magicNumber + "\\n"
                + "name=" + bfxName() + "\\n"
                + "period=" + (this.period.getInterval() / 1000) + "\\n"
                + "gmt=" + (t / 1000) + "\\n"
                + "server=" + (bfxLastPrice / 1000) + "\\n"
                + "decided=" + (bfxDecided / 1000) + "\\n"
                + "halted=" + ${n?'(killHalted ? "1" : "0")':'"0"'} + "\\n";
        // Written whole and then moved into place: BotFactoryFX never reads half of it.
        java.io.File file = bfxBeatFile();
        java.io.File tmp = new java.io.File(file.getPath() + ".tmp");
        try {
            java.nio.file.Files.write(tmp.toPath(), text.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1));
            try {
                java.nio.file.Files.move(tmp.toPath(), file.toPath(), java.nio.file.StandardCopyOption.REPLACE_EXISTING,
                        java.nio.file.StandardCopyOption.ATOMIC_MOVE);
            } catch (java.nio.file.AtomicMoveNotSupportedException e) {
                java.nio.file.Files.move(tmp.toPath(), file.toPath(), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (Exception e) {
            // A heartbeat missed is the next one.
        }
    }

    /** The robot is no longer here: its heartbeat goes, as in MetaTrader when it is taken off its chart. */
    private void bfxStopBeating() {
        if (bfxFolder == null || instrument == null) return;
        bfxBeatFile().delete();
    }

    /** One line to this month's journal. A new month starts a new file, whose first line says whose it is. */
    private void bfxJournal(String line) {
        if (bfxFolder == null || instrument == null) return;
        java.util.Calendar c = java.util.Calendar.getInstance(java.util.TimeZone.getTimeZone("UTC"));
        c.setTimeInMillis(System.currentTimeMillis());
        String month = String.format(java.util.Locale.ROOT, "%04d%02d", c.get(java.util.Calendar.YEAR), c.get(java.util.Calendar.MONTH) + 1);
        java.io.File file = new java.io.File(new java.io.File(bfxFolder, "${h.DIARIO_CARPETA}"),
                instrument.name() + "_" + magicNumber + "_" + month + ".csv");
        String head = file.length() > 0 ? "" : "${h.DIARIO_CABECERA},${h.DIARIO_VERSION},jforex," + instrument.name() + "," + magicNumber + ","
                + (this.period.getInterval() / 1000) + "," + bfxName() + "\\n";
        try (java.io.FileOutputStream out = new java.io.FileOutputStream(file, true)) {
            out.write((head + line + "\\n").getBytes(java.nio.charset.StandardCharsets.ISO_8859_1));
        } catch (Exception e) {
            // A line missed: BotFactoryFX counts a bar it cannot read as not decided, and invents nothing.
        }
    }

    /** It starts, or starts again: the balance it starts from, and 0 for the hours it takes off
     *  the clock, because JForex counts in UTC. */
    private void bfxJournalStart() {
        bfxJournal("S," + (System.currentTimeMillis() / 1000) + "," + bfxNum(bfxEquity, 2) + ",0");
    }

    /** A bar decided: when it opened, its close as this robot saw it, what the exit, long and short
     *  rules said, and why it did not enter if it did not: P a trade open, W an entry order waiting,
     *  D the day's limits (or the cut-off, the trading hours, Friday), - nothing stopped it. */
    private void bfxJournalBar(IBar bar, boolean exit, boolean isLong, boolean isShort, String door) {
        bfxJournal("B," + (bar.getTime() / 1000) + "," + bfxNum(bar.getClose(), bfxDigits()) + "," + (exit ? "1" : "0")
                + "," + (isLong ? "1" : "0") + "," + (isShort ? "1" : "0") + "," + door);
    }

    /** An order and JForex's answer: the bar it belongs to, when it was sent, what for, its label,
     *  buy (1) or sell (-1) (the side of the trade it opens, closes or moves), the lots, the price
     *  asked, the stop and the target, whether it went through, what JForex answered and the price
     *  it filled at (0 if nothing filled). */
    private void bfxJournalOrder(BfxSent o, String label, boolean ok, int code, double got) {
        bfxJournal("O," + (o.bar / 1000) + "," + (o.at / 1000) + "," + o.what + "," + label + "," + o.side
                + "," + bfxNum(o.lots, 3) + "," + bfxNum(o.asked, bfxDigits()) + "," + bfxNum(o.sl, bfxDigits())
                + "," + bfxNum(o.tp, bfxDigits()) + "," + (ok ? "1" : "0") + "," + code + "," + bfxNum(got, bfxDigits()));
    }
${a?`
    /** An entry order seen filled: the bar it filled in, when, its label, its side and the price. */
    private void bfxJournalFill(IOrder order) throws JFException {
        long when = order.getFillTime();
        bfxJournal("F," + (history.getBarStart(this.period, when) / 1000) + "," + (when / 1000) + "," + order.getLabel()
                + "," + (order.isLong() ? 1 : -1) + "," + bfxNum(order.getOpenPrice(), bfxDigits()));
    }
`:""}
    /** The price at the market now: the ask to buy, the bid to sell; 0 before the first price. */
    private double bfxQuote(boolean buy) throws JFException {
        ITick tick = history.getLastTick(instrument);
        return tick == null ? 0 : buy ? tick.getAsk() : tick.getBid();
    }

    /** Leaves an order sent waiting for JForex's answer (see bfxAnswer). */
    private void bfxAwait(String label, BfxSent sent) {
        if (bfxFolder == null) return;
        java.util.ArrayDeque<BfxSent> waiting = bfxWaiting.get(label);
        if (waiting == null) {
            waiting = new java.util.ArrayDeque<BfxSent>();
            bfxWaiting.put(label, waiting);
        }
        waiting.add(sent);
    }

    // --- Every order goes out through one of these four doors, to the journal ---

    /** An entry: at the market (price 0) or left waiting at its price. */
    private IOrder bfxSubmit(String what, String label, IEngine.OrderCommand cmd, double amount, double price,
            double slippage, double sl, double tp, double lots) throws JFException {
        BfxSent sent = new BfxSent(what, bfxBarSent, System.currentTimeMillis(), cmd.isLong() ? 1 : -1, lots,
                bfxFolder == null ? 0 : price > 0 ? price : bfxQuote(cmd.isLong()), sl, tp, false);
        IOrder order;
        try {
            order = engine.submitOrder(label, instrument, cmd, amount, price, slippage, sl, tp);
        } catch (JFException e) {
            bfxJournalOrder(sent, label, false, ${p.plataforma}, 0);
            throw e;
        }
        if (order == null) {
            bfxJournalOrder(sent, label, false, ${p.plataforma}, 0);
            return null;
        }
        bfxAwait(label, sent);${a?`
        if (price > 0) bfxPlaced.add(label);`:""}
        return order;
    }

    /** A trade closed at the market, or an entry order cancelled; what says why. */
    private void bfxClose(String what, IOrder order) throws JFException {
        int side = order.isLong() ? 1 : -1;
        boolean waiting = order.getState() == IOrder.State.OPENED;
        // A buy is closed by selling at the bid, a sell by buying at the ask.
        BfxSent sent = new BfxSent(what, bfxBarSent, System.currentTimeMillis(), side,
                waiting ? 0 : order.getAmount() * 1000000.0 / bfxUnitsPerLot,
                bfxFolder == null || waiting ? 0 : bfxQuote(side < 0), 0, 0, false);
        try {
            order.close();
        } catch (JFException e) {
            bfxJournalOrder(sent, order.getLabel(), false, ${p.plataforma}, 0);
            throw e;
        }
        bfxAwait(order.getLabel(), sent);
    }
${a||l?`
    /** The stop, moved; what says why. */
    private void bfxSetStop(String what, IOrder order, double sl) throws JFException {
        BfxSent sent = new BfxSent(what, bfxBarSent, System.currentTimeMillis(), order.isLong() ? 1 : -1, 0, 0, sl,
                order.getTakeProfitPrice(), false);
        try {
            order.setStopLossPrice(sl);
        } catch (JFException e) {
            bfxJournalOrder(sent, order.getLabel(), false, ${p.plataforma}, 0);
            throw e;
        }
        bfxAwait(order.getLabel(), sent);
    }
`:""}${a?`
    /** The target, moved; what says why. */
    private void bfxSetTarget(String what, IOrder order, double tp) throws JFException {
        BfxSent sent = new BfxSent(what, bfxBarSent, System.currentTimeMillis(), order.isLong() ? 1 : -1, 0, 0,
                order.getStopLossPrice(), tp, true);
        try {
            order.setTakeProfitPrice(tp);
        } catch (JFException e) {
            bfxJournalOrder(sent, order.getLabel(), false, ${p.plataforma}, 0);
            throw e;
        }
        bfxAwait(order.getLabel(), sent);
    }
`:""}
    /** Which answers settle an order: 0 an entry at the market, 1 an entry order left waiting,
     *  2 a close or a cancel, 3 a change of the stop or the target. */
    private static int bfxFamily(String what) {
        if (what.equals("${h.PARA_QUE.entrada}")) return 0;
        if (what.equals("${h.PARA_QUE.orden}")) return 1;
        if (what.equals("${h.PARA_QUE.stop}") || what.equals("${h.PARA_QUE.ajuste}")) return 3;
        return 2;
    }

    /** Whether a change that went through is this one: JForex says what it changed. */
    private static boolean bfxChanged(IMessage message, boolean target) {
        java.util.Set<IMessage.Reason> reasons = message.getReasons();
        if (reasons == null || reasons.isEmpty()) return true;
        return reasons.contains(target ? IMessage.Reason.ORDER_CHANGED_TP : IMessage.Reason.ORDER_CHANGED_SL);
    }

    /** What JForex answered about an order this robot sent goes to the journal, with what it
     *  answered. An answer about something it did not send, such as a stop or a target the server
     *  triggered, is not one of its orders.${a?" And an entry order left waiting that fills writes its fill.":""} */
    private void bfxAnswer(IMessage message) throws JFException {
        IOrder order = message.getOrder();
        if (bfxFolder == null || order == null || !bfxOwns(order)) return;
        IMessage.Type type = message.getType();${a?`
        if (type == IMessage.Type.ORDER_FILL_OK && bfxPlaced.remove(order.getLabel())) bfxJournalFill(order);`:""}
        java.util.ArrayDeque<BfxSent> waiting = bfxWaiting.get(order.getLabel());
        if (waiting == null) return;
        int code;
        int family;   // as in bfxFamily; -1 either kind of entry
        boolean ok;
        double got = 0;
        switch (type) {
            case ORDER_FILL_OK: code = ${p.hecha}; family = 0; ok = true; got = order.getOpenPrice(); break;
            case ORDER_FILL_REJECTED: code = ${p.llenadoRechazado}; family = 0; ok = false; break;
            case ORDER_SUBMIT_OK: code = ${p.puesta}; family = 1; ok = true; break;
            case ORDER_SUBMIT_REJECTED: code = ${p.rechazadaAlMandar}; family = -1; ok = false; break;
            case ORDER_CLOSE_OK: code = ${p.hecha}; family = 2; ok = true;
                got = order.getState() == IOrder.State.CLOSED ? order.getClosePrice() : 0; break;
            case ORDER_CLOSE_REJECTED: code = ${p.cierreRechazado}; family = 2; ok = false; break;
            case ORDER_CHANGED_OK: code = ${p.hecha}; family = 3; ok = true; break;
            case ORDER_CHANGED_REJECTED: code = ${p.cambioRechazado}; family = 3; ok = false; break;
            default: return;
        }
        for (java.util.Iterator<BfxSent> it = waiting.iterator(); it.hasNext(); ) {
            BfxSent sent = it.next();
            int f = bfxFamily(sent.what);
            if (family == -1 ? f > 1 : f != family) continue;
            if (family == 3 && ok && !bfxChanged(message, sent.target)) continue;
            it.remove();
            if (waiting.isEmpty()) bfxWaiting.remove(order.getLabel());
            bfxJournalOrder(sent, order.getLabel(), ok, code, got);
            return;
        }
    }

    /** What JForex has not answered in a minute goes to the journal as sent, with no answer;
     *  with all, everything still waiting (the robot is stopping). */
    private void bfxUnanswered(boolean all) {
        if (bfxFolder == null || bfxWaiting.isEmpty()) return;
        long now = System.currentTimeMillis();
        java.util.Iterator<java.util.Map.Entry<String, java.util.ArrayDeque<BfxSent>>> entries = bfxWaiting.entrySet().iterator();
        while (entries.hasNext()) {
            java.util.Map.Entry<String, java.util.ArrayDeque<BfxSent>> entry = entries.next();
            java.util.Iterator<BfxSent> it = entry.getValue().iterator();
            while (it.hasNext()) {
                BfxSent sent = it.next();
                if (!all && now - sent.at < 60000) continue;
                it.remove();
                bfxJournalOrder(sent, entry.getKey(), true, ${p.sinRespuesta}, 0);
            }
            if (entry.getValue().isEmpty()) entries.remove();
        }
    }`}${O?"":`

    // --- Helpers ---

    /** Close of the chart bar \`barsAgo\` shifts back. NaN when the history does not
     *  have it, so the condition is false — a zero here was a price to trade on. */
    private double getCloseAgo(IHistory history, Instrument instrument, Period period, int barsAgo) throws JFException {
        IBar bar = history.getBar(instrument, period, OfferSide.BID, barsAgo);
        return bar != null ? bar.getClose() : Double.NaN;
    }`}${L}${function(e,t){if(t.graficoPorHora)return"";let r=new Set,o=new Set,i=e=>{if((e.seriesId??"primary")==="primary"){if("CUSTOM"===e.type){for(let t of en(e))i(t);return}(0,u.esPatronDeVela)(e.type)&&r.add(e.type),("DEMARKER"===e.type||"AO"===e.type||"AC"===e.type||"RVI"===e.type)&&o.add(e.type),("ATR"===e.type||"KELTNER_UPPER"===e.type||"KELTNER_LOWER"===e.type)&&o.add("ATR"),"CHAIKIN_VOL"===e.type&&o.add("CHAIKIN_VOL")}};for(let t of(0,c.bloquesQueLee)(e))for(let e of t.conditions)i(e.left),"indicator"===e.right.kind&&i(e.right.ref);let a=[];if(o.has("DEMARKER")&&a.push(`    /** DeMarker. JForex has none; this is the definition the backtest uses.
     *  NaN without its n + 1 bars: the backtest had no value, so the condition is false. */
    private double deMarker(int n, int shift) throws JFException {
        double subidas = 0, bajadas = 0;
        for (int k = 0; k < n; k++) {
            IBar a = history.getBar(instrument, period, OfferSide.BID, shift + k);
            IBar b = history.getBar(instrument, period, OfferSide.BID, shift + k + 1);
            if (a == null || b == null) return Double.NaN;
            subidas += Math.max(0, a.getHigh() - b.getHigh());
            bajadas += Math.max(0, b.getLow() - a.getLow());
        }
        // No movement either way would make it 0/0. Halfway is what that
        // means: neither buyers nor sellers.
        if (subidas + bajadas == 0) return 0.5;
        return subidas / (subidas + bajadas);
    }`),o.has("ATR")&&a.push(`    /** ATR as the backtest computes it: the mean true range of the n bars from
     *  \`shift\` back, each against the close before it. JForex's own atr() is
     *  Wilder's smoothing, a different number. NaN without its n + 1 bars. */
    private double atrAt(int n, int shift) throws JFException {
        if (n < 1) return Double.NaN;
        double sum = 0;
        for (int k = 0; k < n; k++) {
            IBar b = history.getBar(instrument, period, OfferSide.BID, shift + k);
            IBar p = history.getBar(instrument, period, OfferSide.BID, shift + k + 1);
            if (b == null || p == null) return Double.NaN;
            sum += Math.max(b.getHigh() - b.getLow(), Math.max(Math.abs(b.getHigh() - p.getClose()), Math.abs(b.getLow() - p.getClose())));
        }
        return sum / n;
    }`),o.has("CHAIKIN_VOL")&&a.push(`    /** Chaikin volatility as the backtest computes it: how much the EMA of the range
     *  (high minus low) changed over ten bars, on a window of the n + 10 ranges up to
     *  \`shift\`, the EMA seeded with the mean of the oldest n (which is also its value
     *  ten bars back). JForex's chaikinVolatility() runs its EMA over all the history it
     *  has: a different number. NaN without n + 11 bars, or with no range to compare. */
    private double chaikinAt(int n, int shift) throws JFException {
        if (n < 1 || history.getBar(instrument, period, OfferSide.BID, shift + n + 10) == null) return Double.NaN;
        int total = n + 10;
        double alpha = 2.0 / (n + 1.0), sum = 0;
        for (int i = 0; i < n; i++) {
            IBar b = history.getBar(instrument, period, OfferSide.BID, shift + total - 1 - i);
            if (b == null) return Double.NaN;
            sum += b.getHigh() - b.getLow();
        }
        double seed = sum / n, ema = seed;
        for (int i = n; i < total; i++) {
            IBar b = history.getBar(instrument, period, OfferSide.BID, shift + total - 1 - i);
            if (b == null) return Double.NaN;
            ema = (b.getHigh() - b.getLow()) * alpha + ema * (1.0 - alpha);
        }
        return seed == 0 ? Double.NaN : (ema - seed) / seed * 100.0;
    }`),o.has("RVI")&&a.push(`    /** RVI as the backtest computes it: each bar's body (close minus open)
     *  weighted 1-2-2-1 with the three bars before it, summed over n bars, over
     *  the same sum of the ranges; 0 when they have no range, and summed in the
     *  backtest's own order. JForex's rvi() has the same weights, but it gives
     *  no value until its signal line has one (n + 6 bars, where the backtest
     *  has one at n + 3) and divides 0 by 0 on a flat window. NaN without its
     *  n + 3 bars. */
    private double rviAt(int n, int shift) throws JFException {
        if (n < 1 || history.getBar(instrument, period, OfferSide.BID, shift + n + 2) == null) return Double.NaN;
        double body = 0, range = 0;
        for (int k = n - 1; k >= 0; k--) {
            IBar b0 = history.getBar(instrument, period, OfferSide.BID, shift + k);
            IBar b1 = history.getBar(instrument, period, OfferSide.BID, shift + k + 1);
            IBar b2 = history.getBar(instrument, period, OfferSide.BID, shift + k + 2);
            IBar b3 = history.getBar(instrument, period, OfferSide.BID, shift + k + 3);
            if (b0 == null || b1 == null || b2 == null || b3 == null) return Double.NaN;
            body += (b0.getClose() - b0.getOpen()) + 2.0 * (b1.getClose() - b1.getOpen())
                  + 2.0 * (b2.getClose() - b2.getOpen()) + (b3.getClose() - b3.getOpen());
            range += (b0.getHigh() - b0.getLow()) + 2.0 * (b1.getHigh() - b1.getLow())
                   + 2.0 * (b2.getHigh() - b2.getLow()) + (b3.getHigh() - b3.getLow());
        }
        return range == 0 ? 0 : body / range;
    }`),(o.has("AO")||o.has("AC"))&&a.push(`    /** Awesome Oscillator: SMA(5) - SMA(34) of the median price. */
    private double ao(int shift) throws JFException {
        return indicators.sma(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.MEDIAN_PRICE, 5, shift)
             - indicators.sma(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.MEDIAN_PRICE, 34, shift);
    }`),o.has("AC")&&a.push(`    /** Accelerator: the AO minus its own 5-bar mean. */
    private double ac(int shift) throws JFException {
        double suma = 0;
        for (int k = 0; k < 5; k++) suma += ao(shift + k);
        return ao(shift) - suma / 5.0;
    }`),0===r.size&&0===a.length)return"";let s=[...a,...u.PATTERN_TYPES.filter(e=>r.has(e)).map(e=>{let t=(0,u.expresionDePatron)(e,tn),r=(0,u.miraLaAnterior)(e)?`
        IBar p = history.getBar(instrument, period, OfferSide.BID, n + 1);
        if (p == null) return 0.0;`:"";return`    private double ${ta(e)}(int n) throws JFException {
        IBar b = history.getBar(instrument, period, OfferSide.BID, n);
        if (b == null) return Double.NaN;${r}
        return (${t}) ? 1.0 : 0.0;
    }`})];return`

    // --- BotFactoryFX's own calculations ---

${s.join("\n\n")}`}(e,_)}${B}
}
`}(C,$,j,a));case"ctrader":return function(e,r=null,o={},i=null){var a;let l,h,c=(0,b.impedimentoDeReferencias)(e,o);if(c)return X(`${c.reason} ${c.detail}`.trim());let u=F(e);if(u)return X(`${u.reason} ${u.detail}`.trim());let p=T(e),{usos:m,otrasSeries:g}=O(e),y=g.map(e=>o[e]),w=y.filter(e=>!S[e.timeframe]);if(w.length>0)return X(`${b.SIN_ESA_TEMPORALIDAD} ${w.map(b.detalleDeTemporalidad).join(", ")}`);let $=new Map(m.map(e=>[E(e.ref),e])),L=new Set(["series","operadores"]),D=(l=e.mm,{entrada:(h=e.entry)&&"MARKET"!==h.kind?"STOP"===h.kind?"STOP":"LIMIT":"MARKET",arrastre:"ATR"===l.trailingStopMode?l.trailingStopAtrMultiplier>0?"ATR":null:l.trailingStopPips>0?"PIPS":null,breakEven:l.breakEvenPips>0,topeOperaciones:l.maxTradesPerDay>0,topePerdida:l.maxDailyLossPct>0,velas:(l.maxBarsInTrade??0)>0,minutos:(l.maxMinutesInTrade??0)>0,hora:null!=l.closeAtHourUtc,viernes:null!=l.closeOnFridayHourUtc,horario:null!=l.tradeFromHourUtc&&null!=l.tradeToHourUtc&&l.tradeFromHourUtc!==l.tradeToHourUtc,caida:(l.killMaxDrawdownPct??0)>0,racha:(l.killMaxConsecutiveLosses??0)>0,semana:(l.killMaxWeeklyLossPct??0)>0}),C=e.mm,j=[],q=[],V=(e,t)=>j.push(`        private BfxSeries _${e};
        private BfxSeries ${e} { get { return _${e} ?? (_${e} = ${t}); } }`);for(let e of m){if(e.formula){L.add("formula");let t="primary"===e.serie?"":` (on series ${U(e.serie)}: i is a bar of that series)`;q.push(`        // ${U(e.ref.label||"Formula")}: ${U(e.formula.fuente)}${t}
        private double ${e.nombre}(int i)
        {
            if (i < 0) return double.NaN;
            return ${function e(t,r,o){switch(t.kind){case"number":return B(t.value);case"negate":return`(-${e(t.operand,r,o)})`;case"binary":{let i=e(t.left,r,o),a=e(t.right,r,o);if("*"===t.op)return`BfxMul(${i}, ${a})`;if("/"===t.op)return`BfxDiv(${i}, ${a})`;return`(${i} ${t.op} ${a})`}case"indicator":return M({type:t.type,period:t.period,barsAgo:t.barsAgo,seriesId:o},r,0,!0);case"call":{let i=t.args.map(t=>e(t,r,o));if("abs"===t.name)return`Math.Abs(${i[0]})`;if("sqrt"===t.name)return`BfxSqrt(${i[0]})`;return`Math.${"max"===t.name?"Max":"Min"}(${i[0]}, ${i[1]})`}}}(e.formula.ast,$,e.ref.seriesId)};
        }`);continue}let t=function(e,t,r,o){let i=N(e,t);return i&&""!==r?{piezas:i.piezas,expr:i.expr.replace(/\bV\b/g,o).replace(/\bS_Close\b/g,`S_${r}Close`).replace(/\bS_Ao\b/g,`S_${r}Ao`)}:i}(e.ref.type,e.ref.period,x(e.serie,g),I(e.serie,g));for(let e of t.piezas)L.add(e);V(e.nombre,t.expr)}let z=(0,t.modoDelStop)(e.risk),G=(0,t.atrDelStop)(e.risk),J=G?$.get(E(G)).nombre:"",Q="";if("ATR"===D.arrastre){let e={type:"ATR",period:C.trailingStopAtrPeriod,barsAgo:0},t=$.get(E(e));Q=t?t.nombre:v(e),t||(L.add("atr"),V(Q,`new BfxAtr(V, ${Number.isInteger(C.trailingStopAtrPeriod)?C.trailingStopAtrPeriod:0})`))}let Z=[];for(let e of["primary",...g]){let t=x(e,g),r=I(e,g),o=`S_${t}Close`,i=`S_${t}Ao`,a=e=>j.some(t=>RegExp(`\\b${e}\\b`).test(t));a(o)&&(L.add("close"),Z.push(`        private BfxSeries _${o};
        private BfxSeries ${o} { get { return _${o} ?? (_${o} = new BfxClose(${r})); } }`)),a(i)&&Z.push(`        private BfxSeries _${i};
        private BfxSeries ${i} { get { return _${i} ?? (_${i} = new BfxAwesome(${r})); } }`)}let ee=(0,_.minutesForCode)(e.timeframe)??60,et=[`        private BfxBars _v;
        private BfxBars V { get { return _v ?? (_v = new BfxBars(Bars, ${ee}, null)); } }`,...y.map((e,t)=>`        // Series ${U(e.id)}: ${U(e.symbol)} on ${e.timeframe}, by the symbol in its setting.
        private BfxBars _v_R${t};
        private BfxBars V_R${t} { get { return _v_R${t} ?? (_v_R${t} = new BfxBars(MarketData.GetBars(TimeFrame.${S[e.timeframe]}, Ref${t}Symbol), ${e.minutes}, V)); } }
        // The bar of series ${U(e.id)} that had closed when bar i of the chart closed.
        private int At_R${t}(int i) { return V_R${t}.IndexAt(V.CloseOf(i)); }`)],er=(0,s.resolveInstrument)(e.symbol,i),eo=K(er.pipSize)??1e-4,ei=K(er.unitsPerLot)??1e5,ea=i?K(i.unitsPerLot):null,es=K(i?.maxLeverage),en=null!==es&&es<n.DEFAULT_LEVERAGE?es:n.DEFAULT_LEVERAGE,el="FIXED_LOT"===e.sizing?"FIXED_LOT":"RISK_PERCENT"===e.sizing?"RISK_PERCENT":"KELLY",ed=S[e.timeframe],eh=`BFX-${(0,d.magicDe)(e.id)}`,ec=D.topeOperaciones||D.topePerdida,eu=D.caida||D.racha||D.semana,ef=D.velas||D.minutos||D.hora||D.viernes,ep=D.breakEven||null!==D.arrastre,eb="MARKET"!==D.entrada,em=D.hora||D.viernes,eg=ec||eu||"FIXED_LOT"!==el;(D.horario||D.viernes||D.hora)&&L.add("reloj"),(ec||eu||eg)&&L.add("dias");let ey=(e,t,r,o,i,a)=>`        [Parameter(${H(e)}, Group = ${H(t)}, DefaultValue = ${i}${void 0!==a?`, MinValue = ${a}`:""})]
        public ${r} ${o} { get; set; }`,e_=[];if("FIXED_LOT"===el?e_.push(ey("Lots","Size","double","Lots",B(e.lotSize),.01)):e_.push(ey("Risk per trade (%)","Size","double","RiskPercent",B(e.risk.riskPerTradePct),0)),e_.push(ey("Leverage the backtest capped sizes at","Size","double","BacktestLeverage",B(en),1)),"PIPS"===z)e_.push(ey("Stop loss (pips)","Stops","double","StopLossPips",B(e.risk.stopLossPips),0)),e_.push(ey("Take profit (pips)","Stops","double","TakeProfitPips",B(e.risk.takeProfitPips),0));else{let t="ATR"===z?`x ATR ${G.period}`:"% of price";e_.push(ey(`Stop loss (${t})`,"Stops","double","StopLossFactor",B(e.risk.stopLossFactor??0),0)),e_.push(ey(`Take profit (${t})`,"Stops","double","TakeProfitFactor",B(e.risk.takeProfitFactor??0),0))}D.breakEven&&e_.push(ey("Break-even after (pips)","Stops","double","BreakEvenPips",B(C.breakEvenPips),0)),"PIPS"===D.arrastre&&e_.push(ey("Trailing stop (pips)","Stops","double","TrailingStopPips",B(C.trailingStopPips),0)),"ATR"===D.arrastre&&e_.push(ey(`Trailing stop (x ATR ${C.trailingStopAtrPeriod})`,"Stops","double","TrailingAtrMultiplier",B(C.trailingStopAtrMultiplier),0)),eb&&(e_.push(ey(`${"STOP"===D.entrada?"Stop":"Limit"} order distance (pips)`,"Entry","double","EntryOffsetPips",B(e.entry.offsetPips),0)),e_.push(ey("Order waits (bars)","Entry","double","EntryExpiryBars",B(Math.floor(Math.max(0,e.entry.expiryBars))),0))),D.topeOperaciones&&e_.push(ey("Max trades per day (UTC)","Day","double","MaxTradesPerDay",B(C.maxTradesPerDay),0)),D.topePerdida&&e_.push(ey("Max daily loss (%)","Day","double","MaxDailyLossPct",B(C.maxDailyLossPct),0)),D.velas&&e_.push(ey("Close after (bars)","Clock","double","CloseAfterBars",B(C.maxBarsInTrade??0),0)),D.minutos&&e_.push(ey("Close after (minutes)","Clock","double","CloseAfterMinutes",B(C.maxMinutesInTrade??0),0)),D.hora&&e_.push(ey("Close at hour (UTC)","Clock","double","CloseAtHourUtc",B(C.closeAtHourUtc),0)),D.horario&&(e_.push(ey("Trade from hour (UTC)","Clock","double","TradeFromHourUtc",B(C.tradeFromHourUtc),0)),e_.push(ey("Trade until hour (UTC)","Clock","double","TradeToHourUtc",B(C.tradeToHourUtc),0))),D.viernes&&e_.push(ey("Friday close from hour (UTC)","Clock","double","FridayCloseHourUtc",B(C.closeOnFridayHourUtc),0)),D.caida&&e_.push(ey("Cut-off: drawdown (%)","Cut-off","double","KillMaxDrawdownPct",B(C.killMaxDrawdownPct??0),0)),D.racha&&e_.push(ey("Cut-off: losses in a row","Cut-off","double","KillMaxConsecutiveLosses",B(C.killMaxConsecutiveLosses??0),0)),D.semana&&e_.push(ey("Cut-off: weekly loss (%)","Cut-off","double","KillMaxWeeklyLossPct",B(C.killMaxWeeklyLossPct??0),0)),y.forEach((e,t)=>e_.push(ey(`Series ${e.id}: symbol`,"Reference series","double",`Ref${t}Symbol`,H(e.symbol)).replace(`public double Ref${t}Symbol`,`public string Ref${t}Symbol`))),e_.push(ey("Pip size the backtest used","Instrument","double","BacktestPipSize",B(eo),0)),e_.push(ey("Lot size the backtest used (units)","Instrument","double","BacktestUnitsPerLot",B(ei),0)),null===ea&&e_.push(ey("Check the instrument","Instrument","bool","InstrumentCheck","true")),e_.push(ey("Label of its trades","Robot","double","Label",H(eh)).replace("public double Label","public string Label")),eg&&e_.push(ey("Start over (forget what it counted)","Robot","bool","StartOver","false"));let ew=["        private bool _ready;","        // The backtest's equity: what the cBot had when it started, plus every trade it","        // has closed since. It sizes on it and its limits read it.","        private double _equity;","        // The bar a close that the cBot asks for belongs to; -1 while it asks none (a stop","        // or a target, in the bar now forming).","        private int _closingBar = -1;",...ec?["        // The UTC day, as the backtest counts it: the equity it began with, what its","        // closed trades made, and how many trades it opened.","        private long _day = long.MinValue;","        private double _dayStartEquity, _dayPnl;","        private int _tradesToday;"]:[],...eu?["        // The account cut-off: once it trips, nothing new opens until Start over.","        private bool _cutOff;","        private double _peakEquity;","        private int _lossStreak;",...D.semana?["        private long _week = long.MinValue;","        private double _weekStartEquity, _weekPnl;"]:[]]:[],...eg?["        // When the last trade it counted closed (ticks), to count those that close while it is off.","        private long _settledUntil;"]:[]],ek=`        protected override void OnStart()
        {
            if (TimeFrame != TimeFrame.${ed})
            {
                Print("BotFactoryFX: this strategy was measured on ${ed} bars and this chart is " + TimeFrame + ". Add the cBot to a ${ed} chart.");
                Stop();
                return;
            }
${null!==ea?`            if (BacktestUnitsPerLot > 0 && Symbol.LotSize > 0 && Math.Abs(Symbol.LotSize - BacktestUnitsPerLot) > BacktestUnitsPerLot * 0.000001)
                Print("BotFactoryFX: " + SymbolName + " is traded here in lots of " + Symbol.LotSize + " units, and the strategy was measured with lots of "
                    + BacktestUnitsPerLot + " units: every size is put in this broker's lots, the same units as measured.");
`:`            if (InstrumentCheck && BacktestUnitsPerLot > 0 && Math.Abs(Symbol.LotSize - BacktestUnitsPerLot) > BacktestUnitsPerLot * 0.000001)
            {
                Print("BotFactoryFX: " + SymbolName + " is traded here in lots of " + Symbol.LotSize + " units, and the strategy was measured with lots of "
                    + BacktestUnitsPerLot + " units. Every size would be a different bet from the one measured, so this cBot does not trade."
                    + " Use the symbol that matches, or set Check the instrument to false if you know why they differ.");
                Stop();
                return;
            }
`}            if (BacktestPipSize < Symbol.TickSize * 0.999)
                Print("BotFactoryFX: the pip the strategy was measured in (" + BacktestPipSize + ") is finer than this broker's price step for "
                    + SymbolName + " (" + Symbol.TickSize + "): its stops and targets are rounded to that step.");
            if (SymbolName != ${H(e.symbol)})
                Print("BotFactoryFX: the strategy was measured on " + ${H(e.symbol)} + " and runs here on " + SymbolName + ".");
${y.map((e,t)=>`            try
            {
                if (V_R${t}.Last < -1) return;
            }
            catch (Exception e)
            {
                Print("BotFactoryFX: series " + ${H(e.id)} + " reads " + Ref${t}Symbol + ", and cTrader could not give its bars (" + e.Message
                    + "). Choose its symbol in the setting \\"Series " + ${H(e.id)} + ": symbol\\" and start again.");
                Stop();
                return;
            }
`).join("")}            _equity = Account.Balance;${eu?`
            _peakEquity = _equity;`:""}${eg?`
            Restore();`:""}
            Positions.Closed += OnPositionClosed;${eb?`
            Positions.Opened += OnPositionOpened;`:""}
            _ready = true;
        }`,eS=[...eu?["            if (_cutOff) return;"]:[],...ec?["            if (!DayAllowsNewTrades()) return;"]:[],...D.horario||D.hora||D.viernes?["            if (!ClockAllowsNewTrades(i)) return;"]:[]],eT=`        protected override void OnBar()
        {
            if (!_ready) return;
            // The bar that just closed. The last one in Bars has just opened.
            int i = Bars.Count - 2;
            if (i < 0) return;${ec||D.semana?`
            Roll(i);`:""}

            // An open trade: the exit rule, ${ef?"the clock, ":""}${ep?"the stop that moves, ":""}in the backtest's order.
            Position open = Positions.Find(Label, SymbolName);
            if (open != null) open = Manage(open, i);
            if (open != null) return;${eb?`

            // An order still waiting: no new one. Its last bar has closed: it expires.${em?`
            // So does it if the bar now forming is in the closing window: nothing opens in it.`:""}
            PendingOrder waiting = WaitingOrder();
            if (waiting != null)
            {
                if (i >= WaitsUntil(waiting)${em?" || InClosingWindow(i + 1)":""}) CancelPendingOrder(waiting);
                return;
            }`:""}
${eS.length>0?`
            // What may stop a new trade: ${[eu?"the account cut-off":"",ec?"the day's limits":"",D.horario||D.hora||D.viernes?"the clock":""].filter(Boolean).join(", ")}.
${eS.join("\n")}
`:""}
            // A new entry: long before short, as the backtest decides.
            TradeType side;
            if (CheckLongEntry(i)) side = TradeType.Buy;
            else if (CheckShortEntry(i)) side = TradeType.Sell;
            else return;
            Enter(side, i);
        }`,e$=`        // What the backtest does with an open trade at the close of bar i: the exit rule${ef?",\n        // then the clock":""}${ep?", then the stop that moves":""}. Returns the trade if it is still open.
        private Position Manage(Position open, int i)
        {
            if (CheckExit(i)) return Close(open, i, "the exit rule");${ef?`
            if (ClockSaysClose(open, i)) return Close(open, i, "the clock");`:""}${ep?`
            MoveStop(open, i);`:""}
            return Positions.Find(Label, SymbolName);
        }

        // Closes at the market a trade that bar i says to close.
        private Position Close(Position p, int i, string why)
        {
            _closingBar = i;
            TradeResult r = ClosePosition(p);
            _closingBar = -1;
            if (!r.IsSuccessful) Print("BotFactoryFX: " + why + " could not close the trade: " + r.Error + ".");
            return Positions.Find(Label, SymbolName);
        }

        // The bar a trade belongs to: for a market entry, the signal bar (its time is in
        // the trade's comment); for a waiting order, the bar it filled in.
        private int EntryBar(Position p)
        {
            long t;
            if (p.Comment != null && p.Comment.StartsWith("BFX m ") && long.TryParse(p.Comment.Substring(6), NumberStyles.Integer, CultureInfo.InvariantCulture, out t))
                return BarAt(t);
            return BarAt((p.EntryTime.Ticks - 621355968000000000L) / 10000L);
        }

        // The last bar that starts at or before t (milliseconds), the one forming included.
        private int BarAt(long t)
        {
            int lo = 0, hi = Bars.Count - 1, best = 0;
            while (lo <= hi)
            {
                int mid = (lo + hi) / 2;
                if (V.T(mid) <= t) { best = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            return best;
        }`,eE=ef||D.horario?`${ef?`

        // The exits by the clock, checked after the exit rule, at the close of bar i.
        private bool ClockSaysClose(Position p, int i)
        {
            int entry = EntryBar(p);
            long t = V.T(i);${D.velas?`
            if (CloseAfterBars > 0 && i - entry >= CloseAfterBars) return true;`:""}${D.minutos?`
            if (CloseAfterMinutes > 0 && (t - V.T(entry)) / 60000.0 >= CloseAfterMinutes) return true;`:""}${em?`
            // The closing ${[D.hora?"hour":"",D.viernes?"Friday":""].filter(Boolean).join(" and the ")}: by the bar now forming (see InClosingWindow).
            if (InClosingWindow(i + 1)) return true;`:""}
            return false;
        }`:""}${D.horario||em?`

        // Whether the signal of bar i may open a trade: ${[D.horario?"bar i starts within the trading hours":"",em?"the bar now forming is not in the closing window":""].filter(Boolean).join(", and ")}.
        private bool ClockAllowsNewTrades(int i)
        {${D.horario?`
            double h = BfxHour(V.T(i));
            if (TradeFromHourUtc != TradeToHourUtc
                && !(TradeFromHourUtc < TradeToHourUtc ? h >= TradeFromHourUtc && h < TradeToHourUtc : h >= TradeFromHourUtc || h < TradeToHourUtc))
                return false;`:""}${em?`
            if (InClosingWindow(i + 1)) return false;`:""}
            return true;
        }`:""}${em?`

        // The closing window (15-12-2026), BEFORE the gap the closing ${[D.hora?"hour":"",D.viernes?"Friday":""].filter(Boolean).join(" and the ")} ${D.hora&&D.viernes?"are":"is"} there to
        // avoid: bar j — the one now forming — read on its own clock (UTC) and length, with no
        // price it has not had. ${[D.hora?"Any part of it between CloseAtHourUtc and the next hour":"",D.viernes?"ending after FridayCloseHourUtc on its week's Friday — a weekend bar too —":""].filter(Boolean).join(", or ")} puts it in.
        // In it nothing is open: what is open closes at its first price, nothing new opens and
        // a waiting order is cancelled, as in the backtest.
        private bool InClosingWindow(int j)
        {
            double start = V.T(j);
            double length = ${ee} * 60000.0;${D.hora?`
            if (CloseAtHourUtc >= 0 && CloseAtHourUtc <= 23 && CloseAtHourUtc == Math.Floor(CloseAtHourUtc))
            {
                double inDay = start - Math.Floor(start / 86400000.0) * 86400000.0;
                double from = CloseAtHourUtc * 3600000.0;
                // That day's hour, or the next day's for a bar that runs past midnight.
                if ((inDay < from + 3600000.0 && from < inDay + length) || from + 86400000.0 < inDay + length) return true;
            }`:""}${D.viernes?`
            if (FridayCloseHourUtc >= 0 && FridayCloseHourUtc <= 23 && FridayCloseHourUtc == Math.Floor(FridayCloseHourUtc))
            {
                // Milliseconds since Monday 00:00 UTC: 1 January 1970 was a Thursday.
                double inWeek = start + 3 * 86400000.0 - Math.Floor((start + 3 * 86400000.0) / 604800000.0) * 604800000.0;
                if (inWeek + length > 4 * 86400000.0 + FridayCloseHourUtc * 3600000.0) return true;
            }`:""}
            return false;
        }`:""}`:"",ev=ep?`

        // Break-even and the trailing stop, at the close of bar i, from the best price
        // since the trade entered. A short is measured on the ask, which is where its stop
        // triggers; the backtest counts it on the bid one spread lower, and it is the same.
        private void MoveStop(Position p, int i)
        {
            if (!p.StopLoss.HasValue) return;
            bool isLong = p.TradeType == TradeType.Buy;
            double sign = isLong ? 1 : -1;
            int from = EntryBar(p) + (p.Comment != null && p.Comment.StartsWith("BFX m ") ? 1 : 0);
            double best = p.EntryPrice;
            for (int k = Math.Max(0, from); k <= i; k++)
            {
                if (isLong) { if (V.H(k) > best) best = V.H(k); }
                else { double ask = V.L(k) + Symbol.Spread; if (ask < best) best = ask; }
            }
            double before = p.StopLoss.Value, stop = before;${D.breakEven?`
            double advance = (best - p.EntryPrice) * sign / BacktestPipSize;
            if (BreakEvenPips > 0 && (stop - p.EntryPrice) * sign < 0 && advance >= BreakEvenPips) stop = p.EntryPrice;`:""}${D.arrastre?`
            double distance = ${"PIPS"===D.arrastre?"TrailingStopPips * BacktestPipSize":`${Q}[i] * TrailingAtrMultiplier`};
            if (distance > 0)
            {
                double trailed = best - sign * distance;
                // A stop only ever moves in the trader's favour.
                if ((trailed - stop) * sign > 0) stop = trailed;
            }`:""}
            if (stop == before) return;
            // A stop the price has already passed is one no broker takes: the backtest
            // closes at the market there, and so does this.
            if (isLong ? Symbol.Bid <= stop : Symbol.Ask >= stop)
            {
                Close(p, i, "the stop it moved");
                return;
            }
            TradeResult r = ModifyPosition(p, stop, p.TakeProfit, ProtectionType.Absolute);
            if (!r.IsSuccessful) Print("BotFactoryFX: the stop could not be moved: " + r.Error + ".");
        }`:"",ex=`

        // Each trade of this cBot that closes: the backtest's equity${ec?", the day":""}${eu?" and the cut-off":""}.
        private void OnPositionClosed(PositionClosedEventArgs args)
        {
            Position p = args.Position;
            if (p.Label != Label || p.SymbolName != SymbolName) return;
            Settle(p.NetProfit, _closingBar >= 0 ? _closingBar : Bars.Count - 1${eg?", Server.Time.Ticks":""});
        }

        // A closed trade, counted on bar \`bar\`: the one whose close decided it, or the bar a
        // stop or a target was hit in.
        private void Settle(double pnl, int bar${eg?", long closedAt":""})
        {${ec||D.semana?`
            Roll(bar);`:""}
            _equity += pnl;${ec?`
            _dayPnl += pnl;`:""}${eu?`
            NoteForCutOff(pnl);`:""}${eg?`
            if (closedAt > _settledUntil) _settledUntil = closedAt;
            Save();`:""}
        }${ec||D.semana?`

        // A new UTC ${ec?"day":""}${ec&&D.semana?" or ":""}${D.semana?"week (from Monday)":""} starts with the bar that crosses into it.
        private void Roll(int bar)
        {
            long day = BfxDay(V.T(bar));${ec?`
            if (day != _day)
            {
                _day = day;
                _dayStartEquity = _equity;
                _dayPnl = 0;
                _tradesToday = 0;
            }`:""}${D.semana?`
            long week = BfxFloorDiv(day + 3, 7);
            if (week != _week)
            {
                _week = week;
                _weekStartEquity = _equity;
                _weekPnl = 0;
            }`:""}
        }`:""}${ec?`

        // The day's limits: how many trades it opened, and how much of the day's
        // starting equity its closed trades lost.
        private bool DayAllowsNewTrades()
        {${D.topeOperaciones?`
            if (MaxTradesPerDay > 0 && _tradesToday >= MaxTradesPerDay) return false;`:""}${D.topePerdida?`
            if (MaxDailyLossPct > 0 && _dayStartEquity > 0 && -_dayPnl / _dayStartEquity * 100 >= MaxDailyLossPct) return false;`:""}
            return true;
        }`:""}${eu?`

        // The account cut-off, on the closed balance: ${[D.caida?"its fall from the peak":"",D.racha?"losses in a row":"",D.semana?"the week's loss":""].filter(Boolean).join(", ")}.
        private void NoteForCutOff(double pnl)
        {
            _lossStreak = pnl < 0 ? _lossStreak + 1 : 0;${D.semana?`
            _weekPnl += pnl;`:""}
            if (_equity > _peakEquity) _peakEquity = _equity;
            if (_cutOff) return;
            string why = null;${D.caida?`
            if (KillMaxDrawdownPct > 0 && _peakEquity > 0 && (_peakEquity - _equity) / _peakEquity * 100 >= KillMaxDrawdownPct)
                why = "its balance fell " + KillMaxDrawdownPct + "% from its peak";`:""}${D.racha?`
            ${D.caida?"else ":""}if (KillMaxConsecutiveLosses > 0 && _lossStreak >= KillMaxConsecutiveLosses)
                why = _lossStreak + " trades in a row lost";`:""}${D.semana?`
            ${D.caida||D.racha?"else ":""}if (KillMaxWeeklyLossPct > 0 && _weekStartEquity > 0 && -_weekPnl / _weekStartEquity * 100 >= KillMaxWeeklyLossPct)
                why = "this week lost " + KillMaxWeeklyLossPct + "% of its balance";`:""}
            if (why == null) return;
            _cutOff = true;
            Print("BotFactoryFX: account cut-off: " + why + ". It opens nothing more until you set Start over to true and start it again;"
                + " a trade already open runs to its stop, its target or its exit, as in the backtest.");
        }`:""}${eg?`

        // What it counts survives a restart, in this instance's local storage. Not in a
        // backtest, which always starts clean.
        private const string StateKey = "BotFactoryFX state";

        private void Save()
        {
            if (IsBacktesting) return;
            string[] v =
            {
                "1", R(_equity), _settledUntil.ToString(CultureInfo.InvariantCulture),${ec?`
                _day.ToString(CultureInfo.InvariantCulture), R(_dayStartEquity), R(_dayPnl), _tradesToday.ToString(CultureInfo.InvariantCulture),`:""}${eu?`
                _cutOff ? "1" : "0", R(_peakEquity), _lossStreak.ToString(CultureInfo.InvariantCulture),`:""}${D.semana?`
                _week.ToString(CultureInfo.InvariantCulture), R(_weekStartEquity), R(_weekPnl),`:""}
            };
            LocalStorage.SetString(StateKey + " " + Label, string.Join(";", v), LocalStorageScope.Instance);
            LocalStorage.Flush(LocalStorageScope.Instance);
        }

        // Takes back what it counted before it stopped, and counts the trades that
        // closed while it was off.
        private void Restore()
        {
            if (IsBacktesting) return;
            if (StartOver)
            {
                LocalStorage.Remove(StateKey + " " + Label, LocalStorageScope.Instance);
                LocalStorage.Flush(LocalStorageScope.Instance);
                Print("BotFactoryFX: it starts over, from this account's balance. Set Start over back to false.");
                _settledUntil = Server.Time.Ticks;
                return;
            }
            string kept = LocalStorage.GetString(StateKey + " " + Label, LocalStorageScope.Instance);
            if (string.IsNullOrEmpty(kept)) { _settledUntil = Server.Time.Ticks; return; }
            string[] v = kept.Split(';');
            int n = 0;
            if (v[n++] != "1") { _settledUntil = Server.Time.Ticks; return; }
            _equity = D(v[n++]);
            _settledUntil = L(v[n++]);${ec?`
            _day = L(v[n++]);
            _dayStartEquity = D(v[n++]);
            _dayPnl = D(v[n++]);
            _tradesToday = (int)L(v[n++]);`:""}${eu?`
            _cutOff = v[n++] == "1";
            _peakEquity = D(v[n++]);
            _lossStreak = (int)L(v[n++]);`:""}${D.semana?`
            _week = L(v[n++]);
            _weekStartEquity = D(v[n++]);
            _weekPnl = D(v[n++]);`:""}
            List<HistoricalTrade> missed = new List<HistoricalTrade>();
            foreach (HistoricalTrade t in History)
                if (t.Label == Label && t.SymbolName == SymbolName && t.ClosingTime.Ticks > _settledUntil) missed.Add(t);
            missed.Sort((a, b) => a.ClosingTime.CompareTo(b.ClosingTime));
            foreach (HistoricalTrade t in missed) Settle(t.NetProfit, BarAt((t.ClosingTime.Ticks - 621355968000000000L) / 10000L), t.ClosingTime.Ticks);${eu?`
            if (_cutOff) Print("BotFactoryFX: the account cut-off tripped before it stopped, so it opens nothing new. Set Start over to true to trade again.");`:""}
        }`:""}`,eI=eg||eb?`

        // Numbers kept as text, read back to the same double.
        private static string R(double x) { return x.ToString("R", CultureInfo.InvariantCulture); }
        private static double D(string x) { return double.Parse(x, CultureInfo.InvariantCulture); }${eg?`
        private static long L(string x) { return long.Parse(x, CultureInfo.InvariantCulture); }`:""}`:"",eO=e=>e?M(e,$):"V.C(i)",eP=eb?`        // A ${D.entrada.toLowerCase()} order left at the close of bar i, EntryOffsetPips ${"STOP"===D.entrada?"beyond":"short of"} ${e.entry.levelLong||e.entry.levelShort?"its level":"the close"},
        // as the backtest leaves it. The size and the distances are worked out now, at its price.
        private void Enter(TradeType side, int i)
        {
            bool isLong = side == TradeType.Buy;
            bool above = ${"STOP"===D.entrada?"isLong":"!isLong"};
            double offset = EntryOffsetPips * BacktestPipSize;
            double price = (isLong ? ${eO(e.entry.levelLong)} : ${eO(e.entry.levelShort)}) + (above ? offset : -offset);
            if (double.IsNaN(price) || double.IsInfinity(price)) return;${e.entry.levelLong||e.entry.levelShort?`
            // Left at a level on the wrong side of the close, a broker refuses it, and the backtest does not leave it.
            bool atLevel = isLong ? ${e.entry.levelLong?"true":"false"} : ${e.entry.levelShort?"true":"false"};
            if (atLevel && (above ? !(price > V.C(i)) : !(price < V.C(i)))) return;`:""}
            double sl, tp;
            if (!Distances(i, price, out sl, out tp)) return;
            double units = Units(sl, price);
            string comment = "BFX p ${"STOP"===D.entrada?"S":"L"} " + V.T(i).ToString(CultureInfo.InvariantCulture) + " " + R(sl) + " " + R(tp);
            TradeResult r;
            if (above ? Symbol.Bid > price : Symbol.Bid < price)
                // The bar opens already past it: the backtest fills it at this open, at the market.
                r = ExecuteMarketOrder(side, SymbolName, units, Label, sl / Symbol.PipSize, tp / Symbol.PipSize, comment);
            else${"STOP"===D.entrada?`
                // Triggered by the bid in both directions, as the backtest reads its bid bars.
                r = PlaceStopOrder(side, SymbolName, units, price, Label, sl / Symbol.PipSize, tp / Symbol.PipSize, ProtectionType.Relative, null, comment,
                    false, StopTriggerMethod.Trade, isLong ? StopTriggerMethod.Opposite : StopTriggerMethod.Trade);`:`
                // A buy fills at the ask: one spread above the bid level the backtest waits for.
                r = PlaceLimitOrder(side, SymbolName, units, isLong ? price + Symbol.Spread : price, Label, sl / Symbol.PipSize, tp / Symbol.PipSize,
                    ProtectionType.Relative, null, comment);`}
            if (!r.IsSuccessful)
                Print("BotFactoryFX: " + SymbolName + " could not leave its order: " + r.Error + ". It tries again at the next signal.");
        }

        // This cBot's order still waiting, if any.
        private PendingOrder WaitingOrder()
        {
            foreach (PendingOrder o in PendingOrders)
                if (o.Label == Label && o.SymbolName == SymbolName) return o;
            return null;
        }

        // The last bar an order may fill in: the one after its signal bar, plus EntryExpiryBars.
        private int WaitsUntil(PendingOrder o)
        {
            string[] w = (o.Comment ?? "").Split(' ');
            long t;
            if (w.Length < 4 || !long.TryParse(w[3], NumberStyles.Integer, CultureInfo.InvariantCulture, out t)) return -1;
            return BarAt(t) + 1 + (int)Math.Max(0, Math.Floor(EntryExpiryBars));
        }

        // An order of this cBot that filled: the stop and the target go to the price it
        // filled at, at the distances measured on its signal bar, as in the backtest.
        private void OnPositionOpened(PositionOpenedEventArgs args)
        {
            Position p = args.Position;
            if (p.Label != Label || p.SymbolName != SymbolName || p.Comment == null || !p.Comment.StartsWith("BFX p ")) return;${ec?`
            Roll(Bars.Count - 1);
            _tradesToday++;`:""}${eg?`
            Save();`:""}
            string[] w = p.Comment.Split(' ');
            if (w.Length < 6) return;
            double sign = p.TradeType == TradeType.Buy ? 1 : -1;
            double sl = D(w[4]), tp = D(w[5]);
            double stop = p.EntryPrice - sign * sl, target = p.EntryPrice + sign * tp;
            if (p.StopLoss == stop && p.TakeProfit == target) return;
            TradeResult r = ModifyPosition(p, stop, target, ProtectionType.Absolute);
            if (!r.IsSuccessful) Print("BotFactoryFX: the stop and the target could not be set at the fill: " + r.Error + ".");
        }`:`        // A market entry decided at the close of bar i. It fills at the next price, the
        // next bar's open, and the stop and the target go in pips, so they are measured
        // from that fill: the backtest's entry since 14-12-2026. The comment keeps the
        // signal bar's time, for the clock after a restart.
        private void Enter(TradeType side, int i)
        {
            double sl, tp;
            if (!Distances(i, V.C(i), out sl, out tp)) return;
            double units = Units(sl, V.C(i));
            TradeResult r = ExecuteMarketOrder(side, SymbolName, units, Label, sl / Symbol.PipSize, tp / Symbol.PipSize, "BFX m " + V.T(i).ToString(CultureInfo.InvariantCulture));
            if (!r.IsSuccessful)
            {
                Print("BotFactoryFX: " + SymbolName + " could not open a trade: " + r.Error + ". It tries again at the next signal.");
                return;
            }${ec?`
            _tradesToday++;`:""}${eg?`
            Save();`:""}
        }`,eA="PIPS"===z?`            sl = StopLossPips * BacktestPipSize;
            tp = TakeProfitPips * BacktestPipSize;
            return true;`:"ATR"===z?`            // The ATR of the signal bar, as the backtest measured it; none yet, no entry.
            double unit = ${J}[i];
            sl = tp = 0;
            if (!(unit > 0)) return false;
            sl = unit * StopLossFactor;
            tp = unit * TakeProfitFactor;
            return true;`:`            // A per cent of the price it enters at.
            double unit = price / 100;
            sl = tp = 0;
            if (!(unit > 0)) return false;
            sl = unit * StopLossFactor;
            tp = unit * TakeProfitFactor;
            return true;`,eB="FIXED_LOT"===el?null!==ea?`            // Lots of the instrument that was measured, of BacktestUnitsPerLot units each,
            // put in this broker's lots: the same units, so the same bet.
            double lots = Symbol.LotSize > 0 ? Lots * BacktestUnitsPerLot / Symbol.LotSize : Lots;`:"            double lots = Lots;":`            double lots = RiskLots(sl, ${"KELLY"===el?"KellyFraction()":"RiskPercent / 100"});`,eN=`

        // The volume of an entry with its stop sl away (in price), at this price.
        private double Units(double sl, double price)
        {
${eB}
            lots = Math.Min(lots, AffordableLots(price));
            double units = Symbol.NormalizeVolumeInUnits(Symbol.QuantityToVolumeInUnits(lots), RoundingMode.ToNearest);
            return Math.Max(units, Symbol.VolumeInUnitsMin);
        }

        // maxAffordableLots(): the lots its equity can margin at BacktestLeverage.
        private double AffordableLots(double price)
        {
            double marginPerLot = Symbol.LotSize * price * MoneyPerPrice() / BacktestLeverage;
            if (!(BacktestLeverage > 0) || !(price > 0) || !(_equity > 0) || !(marginPerLot > 0)) return 0.01;
            return Math.Max(0.01, Math.Floor(_equity / marginPerLot * 100) / 100);
        }

        // What a move of 1.0 in the price is worth, per unit, in the account's currency.
        private double MoneyPerPrice()
        {
            return Symbol.PipValue / Symbol.PipSize;
        }${"FIXED_LOT"===el?"":`

        // computeLots(): the lots that lose this fraction of the equity if the stop is
        // hit, in hundredths, never below one.
        private double RiskLots(double sl, double fraction)
        {
            double perLot = sl * Symbol.LotSize * MoneyPerPrice();
            if (!(sl > 0) || !(perLot > 0)) return 0.01;
            return Math.Max(0.01, Math.Round(_equity * fraction / perLot * 100, MidpointRounding.AwayFromZero) / 100);
        }`}${"KELLY"===el?`

        // KELLY: the fraction the Kelly criterion gives on this cBot's closed trades,
        // between 1 % and 25 %; with fewer than 20, or without both a win and a loss,
        // the risk per trade instead.
        private double KellyFraction()
        {
            int wins = 0, losses = 0;
            double sumWin = 0, sumLoss = 0;
            foreach (HistoricalTrade t in History)
            {
                if (t.Label != Label || t.SymbolName != SymbolName) continue;
                if (t.NetProfit > 0) { wins++; sumWin += t.NetProfit; }
                else if (t.NetProfit < 0) { losses++; sumLoss += -t.NetProfit; }
            }
            int closed = wins + losses;
            if (closed < 20 || wins == 0 || losses == 0) return RiskPercent / 100;
            double winRate = (double)wins / closed;
            double avgWin = sumWin / wins, avgLoss = sumLoss / losses;
            double payoff = avgLoss == 0 ? avgWin : avgWin / avgLoss;
            double raw = payoff == 0 ? 0 : winRate - (1 - winRate) / payoff;
            return Math.Min(Math.Max(raw, 0.01), 0.25);
        }`:""}`,eM=[];D.velas&&eM.push(`after ${C.maxBarsInTrade} bars`),D.minutos&&eM.push(`after ${C.maxMinutesInTrade} minutes from the start of the bar it belongs to`);let eD=[];D.hora&&eD.push(`before ${C.closeAtHourUtc}:00 UTC every day`),D.viernes&&eD.push(`on Friday before ${C.closeOnFridayHourUtc}:00 UTC, opening nothing until Monday`);let eC=[D.breakEven?`the stop goes to the entry once the trade is ${C.breakEvenPips} pips ahead`:"","PIPS"===D.arrastre?`the stop trails ${C.trailingStopPips} pips behind the best price`:"","ATR"===D.arrastre?`the stop trails ${C.trailingStopAtrMultiplier} x ATR ${C.trailingStopAtrPeriod} behind the best price`:""].filter(Boolean),eR=[D.topeOperaciones?`${C.maxTradesPerDay} trades a day`:"",D.topePerdida?`a loss of ${C.maxDailyLossPct}% of the day's starting equity`:""].filter(Boolean),eF=[D.caida?`a fall of ${C.killMaxDrawdownPct}% from its peak`:"",D.racha?`${C.killMaxConsecutiveLosses} losses in a row`:"",D.semana?`a loss of ${C.killMaxWeeklyLossPct}% in a week`:""].filter(Boolean),eU=[(a=r)?(0,f.provenanceComment)(a,"// "):"",`// ${p} — generated by BotFactoryFX (www.botfactoryfx.com)`,"//",`// Strategy:  ${U(e.name)}`,`// Symbol:    ${U(e.symbol)}`,`// Timeframe: ${U(e.timeframe)} (cTrader: ${ed})`,"//",`// LONG:  ${U(eL(e.entryLong))}`,`// SHORT: ${U(eL(e.entryShort))}`,`// EXIT:  ${U(eL(e.exit))}`,"//",...W(`HOW TO RUN IT: in cTrader, Algo, New cBot; paste this file over the template and build it. Add it to a chart of ${e.symbol} on the ${ed} timeframe: on any other it stops at start, because its rules were measured on ${e.timeframe} bars.`),"//",...W("WHAT IT COMPUTES: every indicator itself, ported from the BotFactoryFX engine with the same arithmetic, so each rule reads the number the backtest read. It does not use cTrader's indicator library, whose formulas differ in places a rule notices. It reads only closed bars, and it runs in UTC: the hour, the weekday and the previous day's levels are UTC, as in the backtest."),"//",...W(`HOW IT TRADES: one position at a time, as the backtest. At the close of each bar it first manages the open trade (the exit rule${ef?", the clock":""}${ep?", the stop that moves":""}), then looks for an entry, long before short, ${eb?`with a ${D.entrada.toLowerCase()} order ${e.entry.offsetPips} pips ${"STOP"===D.entrada?"beyond":"short of"} ${e.entry.levelLong||e.entry.levelShort?"its level":"the close"} that waits ${Math.floor(Math.max(0,e.entry.expiryBars))+1} bar(s) and is then cancelled; if the bar opens already past it, at the market, as the backtest fills it`:"at the market"}. The stop and the target are measured on the signal bar (${"PIPS"===z?"in pips of the size the backtest used":"ATR"===z?`as multiples of the ATR ${G.period} of that bar`:"as a per cent of the price it enters at"}) and travel with the trade, so the broker closes it even if the cBot is stopped.`),...eC.length>0?["//",...W(`THE STOP MOVES at the close of each bar, never against the trade: ${eC.join("; ")}. If the price is already past the new stop, it closes at the market, as the backtest does.`)]:[],...eM.length>0?["//",...W(`THE CLOCK closes the trade at the close of a bar, after the exit rule: ${eM.join("; ")}.`)]:[],...eD.length>0?["//",...W(`THE CLOSING WINDOW closes the trade ${eD.join(", and ")}: before the gap that follows, the night or the weekend. At each new bar the cBot reads the bar now forming, on its own clock and length: if it reaches that hour, what is open closes at its first price, nothing new opens and a waiting order is cancelled, as in the backtest. On H1 that is the bar that opens at that hour; on H4 or D1, the bar that holds it, so the trade closes at its open, before the hour; on D1 every bar reaches every hour, and the closing hour leaves the cBot without trades. If the broker closes before that hour, no bar reaches it: pick one while the market is open.`+(eb?" If the bar of the window opens already past a waiting order's level, the broker fills it on that first tick, before the cBot can cancel it, and the cBot closes it at once: a trade of costs only, that the backtest does not have.":""))]:[],...D.horario?["//",...W(`TRADING HOURS: it opens only on bars that start from ${C.tradeFromHourUtc}:00 to ${C.tradeToHourUtc}:00 UTC; an open trade runs on.`)]:[],...eR.length>0?["//",...W(`THE DAY'S LIMITS, on the UTC day: nothing new after ${eR.join(", or after ")}.`)]:[],...eF.length>0?["//",...W(`ACCOUNT CUT-OFF, on its closed balance: after ${eF.join(", or ")}, it opens nothing more until you set Start over to true.`)]:[],"//",...W("FIXED_LOT"===el?null!==ea?`SIZE: ${e.lotSize} lots of ${ei} units every trade, the instrument that was measured, put in this broker's lots (the same units, so the same bet) and cut to what its equity can margin at 1:${en}, as the backtest cut it.`:`SIZE: ${e.lotSize} lots every trade, cut to what its equity can margin at 1:${en}, as the backtest cut it.`:"RISK_PERCENT"===el?`SIZE: the lots that lose ${e.risk.riskPerTradePct}% of its equity if the stop is hit, in hundredths of a lot and cut to what its equity can margin at 1:${en}, as the backtest sized them.`:`SIZE: the Kelly criterion on this cBot's own closed trades, between 1% and 25% of its equity; until it has 20 of them, with a win and a loss among them, ${e.risk.riskPerTradePct}% per trade. The backtest counted its own trades, so a cBot that starts now sizes like the start of the backtest. Cut to what its equity can margin at 1:${en}.`),...eg?["//",...W(`ITS EQUITY is the account's balance when it starts plus what its own trades make, as the backtest counts it, so other robots on the account do not move its sizes${ec||eu?" or its limits":""}. It survives a restart in the instance's local storage, and the trades that closed while it was off are counted when it starts again. Start over forgets it and starts from the balance.`)]:[],"//",...W(null!==ea?`THE INSTRUMENT: the backtest measured a pip of ${eo} and a lot of ${ei} units. The cBot counts its distances in that pip, and if this broker's lot is a different number of units it works every size in the units measured and the log says so: an index measured at one unit to the lot and traded where the lot is ten units is a tenth of the lots here, the same bet.`:`THE INSTRUMENT: the backtest measured a pip of ${eo} and a lot of ${ei} units. The cBot counts its distances in that pip, and if this broker's lot is a different number of units it does not trade, because every size would be a different bet (set "Check the instrument" to false if you know why they differ).`),...y.length>0?["//",...W(`OTHER SERIES: it also reads ${y.map((e,t)=>`${e.id} (${e.symbol} on ${e.timeframe}, by the symbol in the setting "Series ${e.id}: symbol", in the file Ref${t}Symbol)`).join("; ")}. Before you trust it, check this:`),...(Y(e,"ctrader",o)?.puntos??[]).flatMap(e=>W(`- ${e}`))]:[],...L.has("mfi")?["//",...W("MFI: it weighs each bar by cTrader's tick volume. If the history you measured carried real volume, its MFI was computed on other numbers.")]:[],"//",...W("BotFactoryFX cannot follow this cBot's account yet: there is no cTrader connector, so Quarantine and Live do not read it.")].filter(e=>""!==e).join("\n");return`${eU}

using System;
using System.Collections.Generic;
using System.Globalization;
using cAlgo.API;
using cAlgo.API.Internals;

namespace cAlgo.Robots
{
    [Robot(AccessRights = AccessRights.None, TimeZone = TimeZones.UTC)]
    public class ${p} : Robot
    {
${e_.join("\n\n")}

${ew.join("\n")}

${ek}

${eT}

${e$}${eE}${ev}${ex}${eI}

${eP}

        // The stop and the target of an entry decided on bar i, in price.
        private bool Distances(int i, double price, out double sl, out double tp)
        {
${eA}
        }${eN}

        // ── The rules, on bar i ───────────────────────────────────────────────

${R(e.entryLong,"CheckLongEntry","LONG",$)}

${R(e.entryShort,"CheckShortEntry","SHORT",$)}

${R(e.exit,"CheckExit","EXIT",$)}
${q.length>0?`
${q.join("\n\n")}
`:""}
        // ── What the rules read ───────────────────────────────────────────────

${[...et,...Z,...j].join("\n")}

        // ── The indicators, ported from the BotFactoryFX engine ───────────────

${function(e){let t=new Set,r=e=>{if(t.has(e))return;let o=A.get(e);if(!o)throw new k.ErrorConPlantilla('cTrader: no library piece called "{piece}"',{piece:e});for(let i of(t.add(e),o.necesita??[]))r(i)};for(let t of e)r(t);return P.filter(e=>t.has(e.nombre)).map(e=>e.codigo).join("\n\n")}(L)}
    }
}
`}(C,$,j,a);case"pine":return function(e,r=null,o={},i=null){var a,l;let d,h,u,p=tQ(e,o);if("reason"in p)return er(`${p.reason} ${p.detail}`.trim());let{ctx:b,indicators:m,longRule:g,shortRule:y,exitRule:w,bloque:k}=p,S=m.filter(e=>e.rebuilt),T=m.length>0?m.map(e=>e.declaration).join("\n"):"// (this strategy uses no indicators)",$=e.exit.conditions.length>0,E=""!==k.codigo,v=m.some(e=>e.declaration.includes("var float prevDay")),x=tX(e)?`${tR({type:"ATR",period:e.mm.trailingStopAtrPeriod,barsAgo:0},!1)} * ${tV(e.mm.trailingStopAtrMultiplier)}`:eq(e)?`${tV(e.mm.trailingStopPips)} * pip`:null,I=function(e,t,r){let o=e=>"number"==typeof e&&Number.isFinite(e)&&e>0,i=null!==t&&o(t.pipSize)&&o(t.unitsPerLot)&&("quote"===t.accountSide||"base"===t.accountSide);if(i&&null!==r&&tD(r.symbol,e.symbol)){let e=o(t.maxLeverage)?t.maxLeverage:null;return{pip:t.pipSize,unidades:t.unitsPerLot,ladoBase:"base"===t.accountSide,apalancamiento:Math.min(n.DEFAULT_LEVERAGE,e??1/0),descartada:null}}let a=(0,s.inferInstrument)(e.symbol,1);return{pip:null,unidades:a.unitsPerLot,ladoBase:"base"===a.accountSide,apalancamiento:n.DEFAULT_LEVERAGE,descartada:i?{de:r?r.symbol:null}:null}}(e,i,r),O=(0,c.nivelesDeEntrada)(e),P=(0,t.atrDelStop)(e.risk),A=function(e,r,o,i={largo:null,corto:null},a=null){let s,n=t1(e),l="MARKET"!==n.tipo,d=t2(e),h=null!==d.velas||null!==d.minutos||null!==d.hora||null!==d.viernes,c=null!==d.hora||null!==d.viernes,u="KELLY"===t6(e),f=t3(e),p=null!==f.operaciones||null!==f.perdida,b=(0,t.llevaCorteDeCuenta)(e.mm),m=u||null!==f.perdida||b,g=o.ladoBase,y=e=>g?`(strategy.closedtrades.exit_price(${e}) - strategy.closedtrades.entry_price(${e})) * strategy.closedtrades.size(${e}) / strategy.closedtrades.exit_price(${e})`:`strategy.closedtrades.profit(${e})`,w=e.mm.breakEvenPips>0?`
    if not beDone and (bestPx - entryPx) * side / pip >= ${tV(e.mm.breakEvenPips)}
        stopPx := entryPx
        beDone := true`:"",k=null!==r?`
    trailDistance = ${r}
    if not na(trailDistance) and trailDistance > 0
        trailed = bestPx - trailDistance * side
        if (trailed - stopPx) * side > 0
            stopPx := trailed`:"",S=[e.mm.breakEvenPips>0?`break-even after ${tV(e.mm.breakEvenPips)} pips`:"",null!==r?tX(e)?`a trailing stop ATR(${e.mm.trailingStopAtrPeriod}) x ${tV(e.mm.trailingStopAtrMultiplier)} behind the best price`:`a trailing stop ${tV(e.mm.trailingStopPips)} pips behind the best price`:""].filter(Boolean).join(" and "),T=S?`${eN(`3. On what stays open, ${S}: measured from the best price since entry and moved once per bar, at its close, as in the backtest — never inside the bar, as Pine's own trailing stop would. Sending the exit again with the same ID moves it. If the move puts the stop on the other side of this close, the price has already gone through it: no stop goes out, and step 5 closes the trade at this close, before step 6 can open the next one. The backtest decides it with the next bar's opening price instead, and closes there (see WHERE TRADINGVIEW DIFFERS).`,"// ","//    ",78).join("\n")}
stopNow = false
if side != 0 and not exitNow
    bestPx := side > 0 ? math.max(bestPx, high) : math.min(bestPx, low)${w}${k}
    stopNow := (close - stopPx) * side <= 0
    if not stopNow
        if side > 0
            strategy.exit("Long exit", from_entry = "Long", stop = stopPx, limit = targetPx, alert_message = bfxOrder("exit-long", 0, close, stopPx, targetPx))
        else
            strategy.exit("Short exit", from_entry = "Short", stop = stopPx, limit = targetPx, alert_message = bfxOrder("exit-short", 0, close, stopPx, targetPx))`:"// 3. No break-even and no trailing stop: the stop stays where it was placed.",$=["var int   side     = 0","var float entryPx  = na","var float stopPx   = na","var float targetPx = na","var float bestPx   = na","var bool  beDone   = false"];g&&$.push("// The backtest's own dollars: it turned each closed trade into dollars at","// that trade's own exit price, which is not the rate TradingView converts","// at. Everything below is sized and limited with these.","var float bookedPnl = 0.0","var int   bSeen     = 0"),h&&$.push("var int   entryBar  = na"),null!==d.minutos&&$.push("var int   entryTime = na"),l&&$.push("// The entry order left waiting, if any: its side, price, bar, and how many","// trades the strategy had opened when it was placed.","var int   pendSide   = 0","var float pendPx     = na","var int   pendBar    = na","var int   pendTrades = 0"),u&&$.push("// The Kelly statistics: trades closed so far, won and lost, and their sums.","var int   kSeen    = 0","var float kWins    = 0.0","var float kLosses  = 0.0","var float kWinSum  = 0.0","var float kLossSum = 0.0"),p&&$.push("// The day's limits: the UTC day, and what it has opened and closed so far.","var int   dayNum      = na",...null!==f.operaciones?["var int   tradesToday = 0"]:[],...null!==f.perdida?["var float dayStartEq  = na","var float dayPnl      = 0.0","var int   dSeen       = 0"]:[]),b&&$.push("// The account cut-off: the closed balance and its peak, the losing streak, the","// UTC week and what it has lost, the trades counted, and whether it has tripped.","var float cutEq      = strategy.initial_capital","var float cutPeak    = strategy.initial_capital","var int   cutStreak  = 0","var int   cutWeek    = na","var float cutWeekEq  = na","var float cutWeekPnl = 0.0","var int   cutSeen    = 0","var bool  cutHalted  = false");let E=[h?"entryBar  := bar_index":"",null!==d.minutos?"entryTime := time":"",null!==f.operaciones?"tradesToday := tradesToday + 1":""].filter(Boolean),v=g?`${eN("The backtest's dollars, trade by trade, before anything else reads them: each closed trade converted at its own exit price, as the backtest converted it. TradingView's own account converts at the previous day's close, so its figures drift from these; the sizes, the leverage cap and the day's loss below all come from these.","// ","// ",78).join("\n")}
while bSeen < strategy.closedtrades
    bookedExit = strategy.closedtrades.exit_price(bSeen)
    bookedPnl := bookedPnl + (bookedExit - strategy.closedtrades.entry_price(bSeen)) * strategy.closedtrades.size(bSeen) / bookedExit
    bSeen := bSeen + 1

`:"",x=p?`${eN(["The day's limits, kept as the backtest keeps them.",null!==f.operaciones?`At most ${tV(f.operaciones)} trades are opened in a day: a trade counts on the day it opened, or for an entry order the day it filled.`:"",null!==f.perdida?`No new trade once the trades closed in a day have lost ${tV(f.perdida)}% of the equity the day started with: a trade's profit or loss counts on the day it closed.`:"","The day is the UTC date of each bar's opening time. A limit only stops new entries: the trade already open runs on, and an entry order already waiting may still fill, as in the backtest. TradingView's own strategy.risk.max_intraday_filled_orders and max_intraday_loss are not used: they count the exchange's trading day, and they close the open trade when they trip, which the backtest never did."].filter(Boolean).join(" "),"// ","// ",78).join("\n")}${null!==f.perdida?`
barPnl = 0.0
while dSeen < strategy.closedtrades
    closedPnl = ${y("dSeen")}
    if strategy.closedtrades.exit_bar_index(dSeen) == bar_index
        barPnl := barPnl + closedPnl
    else
        dayPnl := dayPnl + closedPnl
    dSeen := dSeen + 1`:""}
today = math.floor(time / 86400000)
if na(dayNum) or today != dayNum
    dayNum      := today${null!==f.operaciones?`
    tradesToday := 0`:""}${null!==f.perdida?`
    dayStartEq  := strategy.initial_capital + ${g?"bookedPnl":"strategy.netprofit"} - barPnl
    dayPnl      := 0.0
dayPnl := dayPnl + barPnl`:""}

`:"",I=(e,t,r,o)=>`(maxDdCut > 0 and ${t} > 0 and (${t} - ${e}) / ${t} * 100 >= maxDdCut) or (maxStreakCut > 0 and ${r} >= maxStreakCut) or (maxWeekCut > 0 and cutWeekEq > 0 and -${o} / cutWeekEq * 100 >= maxWeekCut)`,O=b?`${eN("The account cut-off, kept as the backtest keeps it: on the closed balance, each closed trade counted once, and the UTC week from Monday 00:00. Once it trips no new trade opens again. The script is recalculated from the chart's first bar on every load, so a cut-off that tripped in the history trips again at the same place: to trade after it, set its inputs to 0.","// ","// ",78).join("\n")}
cutThisWeek = math.floor((math.floor(time / 86400000) + 3) / 7)
while cutSeen < strategy.closedtrades
    if strategy.closedtrades.exit_bar_index(cutSeen) == bar_index and (na(cutWeek) or cutThisWeek != cutWeek)
        cutWeek    := cutThisWeek
        cutWeekEq  := cutEq
        cutWeekPnl := 0.0
    cutPnl = ${y("cutSeen")}
    cutEq      := cutEq + cutPnl
    cutStreak  := cutPnl < 0 ? cutStreak + 1 : 0
    cutWeekPnl := cutWeekPnl + cutPnl
    cutPeak    := math.max(cutPeak, cutEq)
    if not cutHalted and (${I("cutEq","cutPeak","cutStreak","cutWeekPnl")})
        cutHalted := true
        alert("Account cut-off on " + syminfo.ticker + ": no new trade opens again. To trade after it, set its inputs to 0.", alert.freq_once_per_bar_close)
    cutSeen := cutSeen + 1
if na(cutWeek) or cutThisWeek != cutWeek
    cutWeek    := cutThisWeek
    cutWeekEq  := cutEq
    cutWeekPnl := 0.0

`:"",P=l?`${eN("0. The entry order left at an earlier close. If the strategy has opened a trade since, it filled inside this bar: the trade is on from the order price, and the stop and target sent with the order have guarded it since the fill. If it is still waiting, no new signal is read on this bar, as in the backtest, and after the last bar it may fill on it is cancelled.","// ","//    ",78).join("\n")}
if pendSide != 0 and strategy.opentrades + strategy.closedtrades > pendTrades
    side     := pendSide
    entryPx  := pendPx
    stopPx   := pendPx - slPips * pip * pendSide
    targetPx := pendPx + tpPips * pip * pendSide
    bestPx   := pendPx
    beDone   := false${E.map(e=>`
    ${e}`).join("")}
    pendSide := 0
waiting = pendSide != 0
if waiting and ${c?"(bar_index - pendBar > entryExpiry or closingWindow)":"bar_index - pendBar > entryExpiry"}
    if pendSide > 0
        strategy.cancel("Long")
        strategy.cancel("Long exit")
    else
        strategy.cancel("Short")
        strategy.cancel("Short exit")
    pendSide := 0

`:"",A=u?`
${eN("Every trade closed so far, for the Kelly estimate, counted as the backtest counts them: a trade that made money is a win, one that lost money is a loss, and one that broke even is neither.","// ","// ",78).join("\n")}
while kSeen < strategy.closedtrades
    tradePnl = ${y("kSeen")}
    if tradePnl > 0
        kWins   := kWins + 1
        kWinSum := kWinSum + tradePnl
    else if tradePnl < 0
        kLosses  := kLosses + 1
        kLossSum := kLossSum - tradePnl
    kSeen := kSeen + 1
`:"",B=e7(e),L=c?`${eN(`The closing window (see WHERE TRADINGVIEW DIFFERS): the bar that starts at this close, read on its own UTC clock and length, with no price it has not had. ${[null!==d.hora?`Any part of it between ${tV(d.hora)}:00 and ${tV(d.hora)}:59 UTC`:"",null!==d.viernes?`ending after ${tV(d.viernes)}:00 UTC on Friday of its week (a weekend bar too)`:""].filter(Boolean).join(", or ")} puts it in. In it nothing is open: what is open closes at this close, nothing new opens and an order still waiting is cancelled.${null===d.hora||null===(s=(0,_.minutesForCode)(e.timeframe))||60===s?"":s<60?` On this ${e.timeframe} chart that is every bar of that hour: the trade closes before the first, and none opens in them.`:s<1440?` On this ${e.timeframe} chart that is the bar that holds that hour: the trade closes at its open, before the hour.`:` On this ${e.timeframe} chart every bar reaches every hour: with a closing hour the script never trades, in the backtest either.`}`,"// ","// ",78).join("\n")}
cwStart = time_close
cwLen   = time_close - time${null!==d.hora?`
cwInDay = cwStart - math.floor(cwStart / 86400000) * 86400000`:""}${null!==d.viernes?`
cwInWeek = cwStart + 259200000 - math.floor((cwStart + 259200000) / 604800000) * 604800000`:""}
closingWindow = ${[null!==d.hora?`(cwInDay < ${36e5*d.hora+36e5} and ${36e5*d.hora} < cwInDay + cwLen) or ${36e5*d.hora+864e5} < cwInDay + cwLen`:"",null!==d.viernes?`cwInWeek + cwLen > ${3456e5+36e5*d.viernes}`:""].filter(Boolean).join(" or ")}

`:"",N=B||c?`// ${[B?"The trading hours, on the UTC clock of this bar":"",c?"the closing window of the next":""].filter(Boolean).join(", and ")}:
// a new trade only ${[B?"inside the hours":"",c?"outside the window":""].filter(Boolean).join(" and ")}.
clockOk = ${[B?B.desde<B.hasta?`(hour(time, "UTC") >= ${B.desde} and hour(time, "UTC") < ${B.hasta})`:`(hour(time, "UTC") >= ${B.desde} or hour(time, "UTC") < ${B.hasta})`:"",c?"not closingWindow":""].filter(Boolean).join(" and ")}
`:"",M=[null!==d.velas?`barsIn >= ${tV(d.velas)}`:"",null!==d.minutos?`minutesIn >= ${tV(d.minutos)}`:"",c?"closingWindow":""].filter(Boolean),D=[null!==d.velas?`after ${tV(d.velas)} bars in the trade`:"",null!==d.minutos?`after ${tV(d.minutos)} minutes in the trade`:"",null!==d.hora?`before ${tV(d.hora)}:00 UTC, at the close of the bar before the one that reaches that hour`:"",null!==d.viernes?`on Friday before ${tV(d.viernes)}:00 UTC, the same way, and no new trade opens from then until Monday`:""].filter(Boolean).join(", or "),C=h?`${eN(`2. The exit rule and the clock, at the close. The clock closes the trade ${D}, counted as the backtest counts${null!==d.velas||null!==d.minutos?`: ${[null!==d.velas?"bars since the bar it entered on":"",null!==d.minutos?"minutes from that bar's opening time to this bar's":""].filter(Boolean).join(", and ")}`:""}. It is checked after the stop, the target and the exit rule, as there.`,"// ","//    ",78).join("\n")}
barsIn    = bar_index - entryBar${null!==d.minutos?`
minutesIn = (time - entryTime) / 60000.0`:""}
timeUp    = side != 0 and (${M.join(" or ")})
exitNow   = side != 0 and (exitSignal or timeUp)`:`// 2. The exit rule, at the close.
exitNow = side != 0 and exitSignal`,R=S?"(exitNow or stopNow)":"exitNow",F=`${eN(`4. What a new trade is sized from, read before anything closes at this close: the equity already counts the trade the exit is closing, at this close${u?", and so do the Kelly statistics":""}, as the backtest counts ${u?"them":"it"} before sizing the next one.${g?" The open trade counts in the backtest's dollars too: at this close, and at this close's rate.":""}`,"// ","//    ",78).join("\n")}
${g?`openPnl = side == 0 ? 0.0 : (close - entryPx) * strategy.position_size / close
equityNow = strategy.initial_capital + bookedPnl + openPnl`:"equityNow = strategy.equity"}${m?`
closingPnl = ${R} ? ${g?"openPnl":"strategy.openprofit"} : 0.0`:""}${p?`
${eN(`And whether the day still allows a new trade: ${[null!==f.operaciones?"the trades opened today":"",null!==f.perdida?"the loss of the trades closed today, the one the exit is closing at this close included":""].filter(Boolean).join(", and ")}, as the backtest checks ${null!==f.operaciones&&null!==f.perdida?"them":"it"} before each entry.`,"// ","// ",78).join("\n")}${null!==f.perdida?`
dayLoss = dayPnl + closingPnl`:""}
dayOk = ${[null!==f.operaciones?"(maxTradesDay <= 0 or tradesToday < maxTradesDay)":"",null!==f.perdida?"(maxDayLossPct <= 0 or dayStartEq <= 0 or -dayLoss / dayStartEq * 100 < maxDayLossPct)":""].filter(Boolean).join(" and ")}`:""}${b?`
${eN("And whether the account cut-off still allows one, with the trade the exit is closing at this close counted, as the backtest counts it before the next entry.","// ","// ",78).join("\n")}
cutEqNow     = cutEq + closingPnl
cutPeakNow   = math.max(cutPeak, cutEqNow)
cutStreakNow = ${R} ? (closingPnl < 0 ? cutStreak + 1 : 0) : cutStreak
cutWeekNow   = cutWeekPnl + closingPnl
cutOk = not cutHalted and not (${I("cutEqNow","cutPeakNow","cutStreakNow","cutWeekNow")})`:""}`,U=`${N}${eN(`5. The exit rule${h?" or the clock":""} closes the trade at this close. immediately = true fills it on the call, before anything below sends a new order. The backtest fills ${h?"both":"it"} at the next bar's opening price (see WHERE TRADINGVIEW DIFFERS).`,"// ","//    ",78).join("\n")}
if exitNow
    strategy.close_all(comment = ${h?'exitSignal ? "Exit rule" : "Time exit"':'"Exit rule"'}, immediately = true, alert_message = bfxOrder("close", 0, close, stopPx, targetPx))
    side := 0${S?`
if stopNow
    strategy.close_all(comment = "Stop", immediately = true, alert_message = bfxOrder("close", 0, close, stopPx, targetPx))
    side := 0`:""}`,H=(p?" and dayOk":"")+(b?" and cutOk":"")+(N?" and clockOk":""),W=(function(e,t,r){let o=t6(e),{ladoBase:i}=r,a=[i?"marginPerLot = contract / leverage":"marginPerLot = contract * px / leverage","maxLots = equityNow > 0 and px > 0 ? math.max(0.01, math.floor(equityNow / marginPerLot * 100) / 100) : 0.01"];return"FIXED_LOT"===o?a.push("lots = math.min(lotSize, maxLots)"):(a.push(i?"pipValue = pip * contract / px":"pipValue = pip * contract"),a.push("riskFraction = riskPct / 100"),"KELLY"===o&&a.push("kW = kWins + (closingPnl > 0 ? 1 : 0)","kL = kLosses + (closingPnl < 0 ? 1 : 0)","if kW + kL >= 20 and kW > 0 and kL > 0","    winRate  = kW / (kW + kL)","    avgWin   = (kWinSum + math.max(closingPnl, 0)) / kW","    avgLoss  = (kLossSum + math.max(-closingPnl, 0)) / kL","    payoff   = avgLoss == 0 ? avgWin : avgWin / avgLoss","    rawKelly = payoff == 0 ? 0.0 : winRate - (1 - winRate) / payoff","    riskFraction := math.min(math.max(rawKelly, 0.01), 0.25)"),a.push("lots = slPips > 0 and pipValue > 0 ? math.min(math.max(0.01, math.round(equityNow * riskFraction / (slPips * pipValue) * 100) / 100), maxLots) : 0.01")),a.push("qty = lots * contract"),a.map(e=>t+e)})(e,"    ",o).join("\n"),K=l&&(null!==i.largo||null!==i.corto),X="STOP"===n.tipo?"+":"-",j=l?K?`lvlBase = newSide > 0 ? ${i.largo??"close"} : ${i.corto??"close"}
    px = lvlBase ${X} entryOffset * pip * newSide
    lvlOk = not na(px) and (not (newSide > 0 ? ${null!==i.largo} : ${null!==i.corto}) or (px - close) * newSide ${"STOP"===n.tipo?">":"<"} 0)`:`px = close ${X} entryOffset * pip * newSide`:"px = close",q=(0,t.modoDelStop)(e.risk),V="PIPS"===q?"":`
    unitDist = ${"ATR"===q?a??"na":"px / 100.0"}
    distOk = not na(unitDist) and unitDist > 0
    slPips := distOk ? unitDist * slFactor / pip : 0.0
    tpPips := distOk ? unitDist * tpFactor / pip : 0.0`,z="PIPS"===q?"":" and distOk",G=l?`${eN(`6. Flat, nothing waiting — also when the exit has just closed a trade — a new entry order, long first, ${tV(n.distancia)} pips ${"STOP"===n.tipo?"beyond":"back from"} this close, sized at its own price as the backtest sizes it when it fills. Its stop and target go out with it, from the order price: they apply to the trade from the moment it fills, on that same bar.`,"// ","//    ",78).join("\n")}
if side == 0 and not waiting${H} and (longSignal or shortSignal)
    newSide = longSignal ? 1 : -1
    ${j}${V}
${W}
    if qty > 0${K?" and lvlOk":""}${z}
        pendSide   := newSide
        pendPx     := px
        pendBar    := bar_index
        pendTrades := strategy.opentrades + strategy.closedtrades
        if newSide > 0
            strategy.entry("Long", strategy.long, qty = qty, ${"STOP"===n.tipo?"stop":"limit"} = px, alert_message = bfxOrder("buy-${"STOP"===n.tipo?"stop":"limit"}", qty, px, px - slPips * pip, px + tpPips * pip))
            strategy.exit("Long exit", from_entry = "Long", stop = px - slPips * pip, limit = px + tpPips * pip, alert_message = bfxOrder("exit-long", 0, px, px - slPips * pip, px + tpPips * pip))
        else
            strategy.entry("Short", strategy.short, qty = qty, ${"STOP"===n.tipo?"stop":"limit"} = px, alert_message = bfxOrder("sell-${"STOP"===n.tipo?"stop":"limit"}", qty, px, px + slPips * pip, px - tpPips * pip))
            strategy.exit("Short exit", from_entry = "Short", stop = px + slPips * pip, limit = px - tpPips * pip, alert_message = bfxOrder("exit-short", 0, px, px + slPips * pip, px - tpPips * pip))
`:`${eN("6. Flat — also when the exit has just closed a trade — a new one, long first, at this close: without a gap, the price the backtest enters at on the next bar's open. Its stop and target go out on this same execution, measured from this close: waiting for the position to show up would leave the next bar without them, and the backtest checks that bar.","// ","//    ",78).join("\n")}
if side == 0${H} and (longSignal or shortSignal)
    newSide = longSignal ? 1 : -1
    ${j}${V}
${W}
    if qty > 0${z}
        entryPx  := close
        stopPx   := close - slPips * pip * newSide
        targetPx := close + tpPips * pip * newSide
        bestPx   := close
        beDone   := false${E.map(e=>`
        ${e}`).join("")}
        side     := newSide
        if newSide > 0
            strategy.entry("Long", strategy.long, qty = qty, alert_message = bfxOrder("buy", qty, close, stopPx, targetPx))
            strategy.exit("Long exit", from_entry = "Long", stop = stopPx, limit = targetPx, alert_message = bfxOrder("exit-long", 0, close, stopPx, targetPx))
        else
            strategy.entry("Short", strategy.short, qty = qty, alert_message = bfxOrder("sell", qty, close, stopPx, targetPx))
            strategy.exit("Short exit", from_entry = "Short", stop = stopPx, limit = targetPx, alert_message = bfxOrder("exit-short", 0, close, stopPx, targetPx))
`,Y=(e.name||"BotFactoryFX").replace(/[^A-Za-z0-9 ._-]/g,"").slice(0,60);return`// ── Alerts ──────────────────────────────────────────────────────────────────
// TradingView sends nothing to a broker by itself. To trade from this script,
// create an alert on it ("Order fills and alert() function calls"), with a
// webhook URL and this as its message: {{strategy.order.alert_message}}
// Each order below then sends this JSON to whoever executes it. qty 0 on an
// exit means the whole position; stop and target are price levels.
bfxOrder(string action, float qty, float price, float stop, float target) =>
    '{"strategy":"${Y}","symbol":"' + syminfo.ticker + '","action":"' + action + '","qty":' + str.tostring(qty) + ',"price":' + str.tostring(price) + ',"stop":' + str.tostring(stop) + ',"target":' + str.tostring(target) + '}'

// ── Execution: one position, managed as the backtest managed it ─────────────
${ez(e,"// ")}
// Nor does it turn a position round on an opposite signal, and when both
// signals are true on a flat bar it goes long. The script runs once per bar,
// at its close, and with process_orders_on_close its market orders fill at
// that close. The backtest fills them at the next bar's open, where a robot's
// order fills: the same price on bars without a gap, a different one across a
// gap (see WHERE TRADINGVIEW DIFFERS). It keeps the trade the way the
// backtest keeps it: its entry, its stop and target, the best price since
// entry, and whether break-even has fired.
${$.join("\n")}

${v}${x}${O}${L}${P}// 1. A stop or a target filled inside this bar: the trade is already closed.
if side != 0 and strategy.position_size == 0
    side := 0
${A}
${C}

${T}

${F}

${U}

${G}`}(e,x,I,{largo:O.largo?tj(O.largo,b):null,corto:O.corto?tj(O.corto,b):null},P?tj(P,b):null),B=t1(e),L=t3(e);return`//@version=6
// ${"═".repeat(70)}
// ${e.name||"BotFactoryFX strategy"}
// Generated by BotFactoryFX — ${e.symbol} ${e.timeframe}
//${r?`
${(0,f.provenanceComment)(r,"// ")}
//`:""}
// Long:  ${eL(e.entryLong)}
// Short: ${eL(e.entryShort)}
// Exit:  ${eL(e.exit)}
//
// Paste into TradingView's Pine Editor and add to the chart. Set the chart to
// ${e.symbol} ${e.timeframe} — the script reads whatever chart it is on, so a
// different timeframe silently backtests a different strategy.${S.length>0?`
//
// Rebuilt from BotFactoryFX's own formulas (Pine has no built-in, or uses a
// different definition): ${S.map(e=>e.varName).join(", ")}.`:""}${function(e){let t=t1(e);if("MARKET"===t.tipo)return"";let r="STOP"===t.tipo?"a buy stop above the close for a long and a sell stop below it for a short":"a buy limit below the close for a long and a sell limit above it for a short",o=0===t.caducidad?"the next bar only":`the next bar and the ${tV(t.caducidad)} after it`,i=["//","// ENTRY ORDERS — CHECK BEFORE TRADING","//"];return i.push(...eN(`It enters with an order left at the close of the signal bar, ${tV(t.distancia)} pips away: ${r}. The order lives for ${o}, is cancelled if the price has not reached it, and while it waits no new signal is read. Its stop and target go out with it, measured from the order price, and guard the trade from the bar it fills on. All as in the backtest.`,"// ","// ",78)),`
${i.join("\n")}`}(e)}${function(e){let t=t1(e),r="MARKET"!==t.tipo,o="after a closed market — a weekend, a holiday, the night between two daily bars — the backtest closes a trade at the bar's open when it opened beyond the stop or the target, as TradingView does; between two bars with the market open, on news, it closed it at the stop's or the target's own price, and TradingView closes it at that bar's open, as a broker would: worse than the backtest on a stop, better on a target.",i=e.exit.conditions.length>0,a=t2(e),s=[r?"":"enters",...[i?"closes on the exit rule":"",null!==a.velas||null!==a.minutos||null!==a.hora||null!==a.viernes?"closes on the clock":"",eV(e)?"closes a trade whose stop break-even or the trail has put behind the price":""].filter(Boolean)],n=0===s.length?null:1===s.length?s[0]:`${s.slice(0,-1).join(", ")}, and ${s.at(-1)},`,l=[r?`- A gap. When the bar right after the signal, or the first after a weekend, opens beyond the order, the backtest and TradingView both fill it at that open; the backtest then measures the stop and the target from that fill, and TradingView leaves them where the order's price put them. When the market jumps past a waiting order on a later bar with the market open, on news, the backtest filled it at its own price, and TradingView fills it at that bar's open, as a broker would. The same goes for the exits: ${o}`:`- A gap. On the exits, ${o}`];n&&l.push(`- At the market. With process_orders_on_close TradingView ${n} at the close of the bar that decided it. The backtest does it at the opening price of the next bar, where a robot's market order fills${r?"":", and measures the stop and the target from that price"}. Without a gap that is the same price. Across a gap — a weekend, news, the night between two daily bars — the two differ by the gap, and the backtest's is the price a broker would give.${eV(e)?" For the stop behind the price, the backtest closes only if the next bar opens behind it too: if it opens back on the right side, it keeps the trade with the stop in place, and TradingView has already closed it.":""}`),"STOP"===t.tipo?l.push("- The bar it fills on. The backtest counted a touch of the stop anywhere in that bar, even before the fill, which is the cautious reading. TradingView follows the bar's path from the fill on, so a bar that touched the stop only before the order filled is a loss in the backtest and not here."):"LIMIT"===t.tipo&&l.push("- The bar it fills on. The backtest counts the target in that bar only when the bar closes beyond it: its high and low do not say whether the target came before or after the fill, and that is the cautious reading. TradingView follows the bar's path from the fill on, so a bar that went against the trade to fill the order and then reached the target is a win here and, in the backtest, a trade still open. The stop cannot be touched before a limit order fills: it lies beyond the order."),r&&l.push("- A distance of zero. The order sits at the close, and TradingView fills it at that same close. The backtest filled it on the next bar at the same price."),l.push("- TradingView has no minimum distance for stops and orders. A broker you route its alerts to may refuse a level that close to the price."),(e$(e)||null!==e7(e)||null!==e9(e.mm.closeAtHourUtc)||null!==e9(e.mm.closeOnFridayHourUtc))&&l.push("- The clock. This script reads each bar's hour and day in UTC, as the backtest read the history it measured. TradingView stamps its bars in UTC; a history cut on a broker's server clock, as MetaTrader's is, runs two or three hours ahead of it, so the same hour here is a different hour of the market. Check which clock the history was on before trusting the hours."),(null!==e9(e.mm.closeAtHourUtc)||null!==e9(e.mm.closeOnFridayHourUtc))&&l.push("- The closing window. At each close the script reads the bar that starts then, at time_close, and the backtest reads the bar that came next. They are the same bar unless the market closes in between: after a weekend the backtest reads the bar it reopens with, and this script the Saturday bar that never comes. A closing hour reads the same, since a weekend is whole days; the Friday close may differ on the signal of the week's last bar, which this script never takes and the backtest takes at Monday's open when the history has no weekend bars. And if the market closes before the Friday hour, no bar of the session reaches it here: the script may enter on the signal of the week's last bar and hold the trade over the weekend, which the backtest does not. Pick an hour while the market is open.");let d=["//","// WHERE TRADINGVIEW DIFFERS — CHECK BEFORE TRADING","//"];for(let e of(d.push(...eN("What TradingView cannot do the backtest's way:","// ","// ",78)),l))d.push(...eN(e.slice(2),"// - ","//   ",78));return`
${d.join("\n")}`}(e)}${function(e,t,r,o){let i=Y(e,"pine",t);if(!i||0===r.series.size)return"";let a=["//","// REFERENCE SERIES — CHECK BEFORE TRADING","//"];for(let{serie:e,ident:t,tf:o,mismoSimbolo:i}of r.series.values()){let r=e.declaredTimeframe!==e.timeframe?` (loaded as ${tM(e.declaredTimeframe)})`:"",s=t!==e.id?`, called ${t} in this file`:"",n=i?"on syminfo.tickerid, the chart's own symbol":`on the input ${t}Symbol (default ${tM(e.symbol).replace(/[\s/]/g,"")})`;a.push(...tJ(`${tM(e.id)} → ${tM(e.symbol)} ${e.timeframe}${r} → timeframe "${o}" ${n}${s}.`,"//   ","//     "))}for(let e of(a.push("//"),i.puntos))a.push(...tJ(e,"// - ","//   "));return a.push("//",...tJ(`It makes ${o.peticiones} of the 40 data requests a script may make, and they return ${o.elementos} of the 127 values allowed.`,"// ","// ")),`
${a.join("\n")}`}(e,o,b,k)}
// ${"═".repeat(70)}

${a=e,l=I,h=6===(d=a.symbol.toUpperCase().replace(/[^A-Z]/g,"")).length?d.slice(3,6):null,u=[],l.ladoBase?u.push(`The account is in US dollars, as the backtest's was. This chart is quoted in ${h??"another currency"}, so TradingView converts each profit into dollars at the previous day's closing rate, and the backtest converted each trade at its own exit price (pip x contract / price): two different numbers. So the script does not size from TradingView's account. It keeps the backtest's dollars itself, trade by trade, and every lot, the leverage cap and the day's loss come from those. The Strategy Tester's own totals still differ from the backtest's by the gap between the two rates.`):u.push(`The account is in the currency this chart is quoted in and nothing is converted (currency.NONE), because that is how the backtest counted: it valued a pip at pip x contract in the currency the market is quoted in and called the total dollars. On a chart quoted in US dollars, which is most of them, they are dollars.${null!==h&&"USD"!==h?` On ${tM(a.symbol)} they are ${h}: the equity the sizes come from, the day's loss and what the Strategy Tester reports are all in ${h}, exactly as the backtest's "dollars" were.`:""}`),u.map(e=>eN(e,"// ","// ",78).join("\n")).join("\n//\n")}
//
// Margin is 0%: the script caps each order itself at the backtest's ${tV(I.apalancamiento)}:1
// (see "Position sizing"). pyramiding = 2 only lets a new trade open on the
// close where the exit closes the old one; the script never holds two.
//
${t4}
strategy("${(e.name||"BotFactoryFX strategy").replace(/"/g,"'")}",
     overlay = true,
     initial_capital = ${e.startingBalance},
     currency = ${I.ladoBase?"currency.USD":"currency.NONE"},
     default_qty_type = strategy.fixed,
     default_qty_value = 1,
     pyramiding = 2,
     margin_long = 0,
     margin_short = 0,
     calc_on_every_tick = false,
     process_orders_on_close = true)

// ── Inputs ──────────────────────────────────────────────────────────────────
lotSize  = input.float(${tV(e.lotSize)}, "Lot size", minval = 0.0, step = 0.01)
riskPct  = input.float(${tV(e.risk.riskPerTradePct)}, "Risk per trade (%)", minval = 0.0, step = 0.1)
${function(e){let r=e.risk,o=(0,t.modoDelStop)(r);if("PIPS"===o)return`slPips   = input.float(${tV(r.stopLossPips)}, "Stop loss (pips)", minval = 0.0)
tpPips   = input.float(${tV(r.takeProfitPips)}, "Take profit (pips)", minval = 0.0)`;let i="ATR"===o?`x ATR(${Math.max(1,Math.floor(r.stopAtrPeriod??14))})`:"% of price";return`slFactor = input.float(${tV(r.stopLossFactor??0)}, "Stop loss (${i})", minval = 0.0)
tpFactor = input.float(${tV(r.takeProfitFactor??0)}, "Take profit (${i})", minval = 0.0)
// In pips, measured when each entry is decided and kept for its trade.
var float slPips = 0.0
var float tpPips = 0.0`}(e)}${"MARKET"!==B.tipo?`
entryOffset = input.float(${tV(B.distancia)}, "Entry order distance (pips)", minval = 0.0)
entryExpiry = input.float(${tV(B.caducidad)}, "Entry order expiry (bars after the next)", minval = 0.0, step = 1)`:""}${null!==L.operaciones?`
maxTradesDay  = input.float(${tV(L.operaciones)}, "Max trades opened per UTC day (0 = off)", minval = 0.0, step = 1)`:""}${null!==L.perdida?`
maxDayLossPct = input.float(${tV(L.perdida)}, "Max loss per UTC day (% of its starting equity, 0 = off)", minval = 0.0, step = 0.1)`:""}${(0,t.llevaCorteDeCuenta)(e.mm)?`
maxDdCut     = input.float(${tV(e.mm.killMaxDrawdownPct??0)}, "Account cut-off: fall of the closed balance from its peak (%, 0 = off)", minval = 0.0, step = 0.1)
maxStreakCut = input.float(${tV(e.mm.killMaxConsecutiveLosses??0)}, "Account cut-off: losing trades in a row (0 = off)", minval = 0.0, step = 1)
maxWeekCut   = input.float(${tV(e.mm.killMaxWeeklyLossPct??0)}, "Account cut-off: loss in a UTC week (% of its opening equity, 0 = off)", minval = 0.0, step = 0.1)`:""}${k.entradas.length>0?`
// The market of each reference series, as TradingView names it. Check them.
${k.entradas.join("\n")}`:""}

${function(e,t){let r;if(null===t.pip){let r=tM(e.symbol),o=null===t.descartada?"":`${eN(`The instrument spec at hand when this was exported ${null!==t.descartada.de?`is that of the ${tM(t.descartada.de)} data then loaded, not ${r}'s`:`came without the data it belongs to, so nothing ties it to ${r}`}: it is not used. The pip and the lot below are the ones this script works out without one. To carry the spec ${r} was measured with, export with ${r}'s data loaded.`,"// ","// ",78).join("\n")}
//
`;return`${o}// A pip is ten ticks on a 5-digit forex quote (and on 3-digit JPY pairs), and
// one tick everywhere else. Without this the stop is out by a factor of ten on
// exactly the instruments this app is usually pointed at.
pip = syminfo.mintick * (syminfo.mintick == 0.00001 or syminfo.mintick == 0.001 ? 10 : 1)
// One lot, as the backtest counted it for ${tM(e.symbol)}: units of the base currency
// on a currency pair, ounces on a metal, one unit on a market it knows no
// contract for.
contract = ${tV(t.unidades)}`}return`${eN(`A pip is ${tV(t.pip)} and one lot is ${tV(t.unidades)} unit${1===t.unidades?"":"s"}: the sizes the backtest measured with, from the instrument spec of the data it ran on. TradingView's own tick (syminfo.mintick) is not used for the pip: on silver, indices and crypto it is another size, and every stop, target and order distance would be out by that factor. On a chart of another market, change both.`,"// ","// ",78).join("\n")}
pip = ${(r=tV(t.pip)).includes(".")?r:`${r}.0`}
contract = ${tV(t.unidades)}`}(e,I)}

// ── Indicators ──────────────────────────────────────────────────────────────
// Declared once, on every bar. Pine's ta.* functions carry state between bars,
// so calling one inside a condition that is sometimes false corrupts it.${v?`
// Yesterday's levels are taken by UTC day from the bars of the series that
// reads them, as the backtest did, not from TradingView's daily bar: for forex
// that one closes at 17:00 New York.`:""}
${T}
${E?`
// ── Reference series ────────────────────────────────────────────────────────
// Each series is requested once, after the indicators above: the request runs
// them again on that series' own bars. lookahead_off hands every chart bar the
// last bar of the series that had closed by the time this chart bar closed,
// which is what the backtest read. On a live bar TradingView hands over the
// bar still forming instead; "Closed" catches that and steps back one bar, so
// a bar still forming is never read. [k] inside a request counts bars of that
// series, not of the chart. Until a series has enough history the values are
// na, and a condition on na is false, exactly as it was in the backtest.

${k.codigo}
`:""}
// ── Rules ───────────────────────────────────────────────────────────────────
longSignal  = ${g}
shortSignal = ${y}
exitSignal  = ${$?w:"false"}

// ── Position sizing ─────────────────────────────────────────────────────────
${function(e,t){let r=t6(e),{ladoBase:o}=t,i=tV(e.risk.riskPerTradePct),a=[];return"FIXED_LOT"===r?a.push(`Fixed size: ${tV(e.lotSize)} lots on every trade, as the backtest traded it.`):(a.push(`Risk per trade: ${i}% of the equity lost if the stop is hit. lots = equity x risk / (stop in pips x value of one pip on one lot), rounded to 0.01 lots and never below 0.01: the backtest's own arithmetic.`),"KELLY"===r&&a.push(`Kelly: until 20 trades have closed with at least one win and one loss, it risks the ${i}% above. From then on it risks the Kelly fraction of the trades closed so far, win rate - loss rate / (average win / average loss), kept between 1% and 25% of the equity. A trade that broke even counts as neither, as in the backtest, and the trade an exit is closing at this close counts before the next one is sized.`),a.push(o?"The value of a pip is taken in US dollars at the entry price (pip x contract / price), as the backtest took it for a dollar-based pair. The equity it is measured against is the backtest's own, kept by this script (see the header), not TradingView's.":"The value of a pip is pip x contract, as the backtest took it, in the currency this market is quoted in. On a market not quoted in dollars the backtest counted that currency as dollars; the account here is in it too (see the header), so these are the lots the backtest traded. What they risk in real dollars is whatever that currency is worth, which neither the backtest nor this script knows.")),a.push(t.apalancamiento<n.DEFAULT_LEVERAGE?`Every order is also capped at what the account could margin at ${tV(t.apalancamiento)}:1, as the backtest capped them: it assumed ${n.DEFAULT_LEVERAGE}:1, and the venue allows at most ${tV(t.apalancamiento)}:1 on this market.`:`Every order is also capped at what the account could margin at ${n.DEFAULT_LEVERAGE}:1, the leverage the backtest assumed, as it capped them.`,"Margin is set to 0% so that TradingView neither refuses an order nor liquidates one: its v6 default is 100%, no leverage at all, and it would refuse the leveraged entries the backtest took. The cap above is this script's own. A real account at that leverage can face margin calls, which neither the backtest nor this script models."),a.map(e=>eN(e,"// ","// ",78).join("\n")).join("\n//\n")}(e,I)}
leverage = ${tV(I.apalancamiento)}

${A}
`}(C,$,j,a);case"python":{let e=(0,p.generatePython)(C,$,j,{instrumento:a});return e.ok?e.code:et(`${e.reason} ${e.detail}`.trim())}}return ee(C,$)}let Z=2;function ee(e,t){return`${JSON.stringify({formato:"botfactoryfx.estrategia",version:(0,i.llevaGrupos)(e)?Z:1,generado:new Date().toISOString(),procedencia:t,estrategia:e},null,2)}
`}function et(e){return["#!/usr/bin/env python3","# BotFactoryFX did not generate this bot, and here is why.","#",...e.match(/.{1,74}(\s|$)/g)?.map(e=>`# ${e.trim()}`)??[`# ${e}`],"","import sys","",'print(__doc__ or "This strategy cannot be exported to Python yet.", file=sys.stderr)',"raise SystemExit(1)",""].join("\n")}function er(e){return["// BotFactoryFX did not generate this file, and here is why.","//",...e.match(/.{1,74}(\s|$)/g)?.map(e=>`// ${e.trim()}`)??[`// ${e}`],""].join("\n")}function eo(e,t="// "){return e?(0,f.provenanceComment)(e,t)+"\n":""}function ei(e,t){let r=J(t);if("jforex"===t)return`${t$(e)}.${r.extension}`;if("ctrader"===t)return`${T(e)}.${r.extension}`;let o=e.name.replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,40)||"BotFactoryFX_EA";return`${o}.${r.extension}`}function ea(e,t,r){if(!e.expression)return r;let o=(0,a.parseCached)(e.expression);if(!o.ok)return r;let i=o=>{switch(o.kind){case"number":return`${o.value}`;case"negate":return`(-${i(o.operand)})`;case"binary":return`(${i(o.left)} ${o.op} ${i(o.right)})`;case"indicator":return t({type:o.type,period:o.period,barsAgo:o.barsAgo+e.barsAgo,seriesId:e.seriesId});case"call":{let e=o.args.map(i);switch(o.name){case"abs":return`MathAbs(${e[0]})`;case"sqrt":return`MathSqrt(${e[0]})`;case"max":return`MathMax(${e[0]}, ${e[1]})`;case"min":return`MathMin(${e[0]}, ${e[1]})`}return r}}};return i(o.ast)}function es(e,t){let r="java"===t?{MathAbs:"Math.abs",MathSqrt:"Math.sqrt",MathMax:"Math.max",MathMin:"Math.min"}:{MathAbs:"math.abs",MathSqrt:"math.sqrt",MathMax:"math.max",MathMin:"math.min"};return e.replace(/Math(?:Abs|Sqrt|Max|Min)/g,e=>r[e]??e)}function en(e){if("CUSTOM"!==e.type||!e.expression)return[];let t=(0,a.parseCached)(e.expression);return t.ok?t.leaves.map(t=>({type:t.type,period:t.period,barsAgo:t.barsAgo+e.barsAgo,seriesId:e.seriesId})):[]}let el={M1:"PERIOD_M1",M5:"PERIOD_M5",M15:"PERIOD_M15",M30:"PERIOD_M30",H1:"PERIOD_H1",H2:"PERIOD_H2",H3:"PERIOD_H3",H4:"PERIOD_H4",H6:"PERIOD_H6",H8:"PERIOD_H8",H12:"PERIOD_H12",D1:"PERIOD_D1",W1:"PERIOD_W1",MN:"PERIOD_MN1"},ed={...el,M2:"PERIOD_M2",M3:"PERIOD_M3",M4:"PERIOD_M4",M6:"PERIOD_M6",M10:"PERIOD_M10",M12:"PERIOD_M12",M20:"PERIOD_M20"},eh=new Set(["H2","H3","H6","H8","H12"]);class ec extends Error{}function eu(e,t,r){let o={n:0,id:"primary",simbolo:"_Symbol",periodo:"_Period",periodoEnum:"mql4"===t?"(ENUM_TIMEFRAMES)_Period":"_Period",base:"1",constante:"",datos:null,minutos:(0,_.minutesForCode)(e.timeframe)},i=(0,b.seriesQueLee)(e,r),a=[];for(let t of(0,c.bloquesQueLee)(e))for(let e of t.conditions)for(let{ref:t}of eb(e)){let e=t.seriesId??"primary";"primary"===e||a.includes(e)||a.push(e)}let s=e=>a.includes(e)?a.indexOf(e):a.length,n=[...i].sort((e,t)=>s(e.id)-s(t.id)).map((e,r)=>{var o;let i,a=(o=e.timeframe,i="mql4"===t?el:ed,Object.prototype.hasOwnProperty.call(i,o)?i[o]:null);if(!a)throw new ec(`${b.SIN_ESA_TEMPORALIDAD} ${(0,b.detalleDeTemporalidad)(e)}`);let s=r+1;return{n:s,id:e.id,simbolo:`Ref${s}Symbol`,periodo:`Ref${s}Period`,periodoEnum:`Ref${s}Period`,base:`g_ref${s}Shift`,constante:a,datos:e,minutos:e.minutes}}),l={lengua:t,principal:o,otras:n,usos:[],sesionIntradia:!1};return l.sesionIntradia=(0,c.bloquesQueLee)(e).some(e=>e.conditions.some(e=>eb(e).some(({ref:e})=>{if(!e.type.startsWith("SESSION_"))return!1;let t=ef(e,l).minutos;return null===t||t<1440}))),l}function ef(e,t){let r=e.seriesId??"primary";if("primary"===r)return t.principal;let o=t.otras.find(e=>e.id===r);if(!o)throw new ec(`This strategy reads a series that is not loaded, so the file cannot know which market and timeframe it is. ${r}`);return o}function ep(e,t){return 0===e.n?`${1+t}`:0===t?e.base:`${e.base} + ${t}`}function eb(e){let r="CROSS_ABOVE"===e.op||"CROSS_BELOW"===e.op,o="TURNS_UP"===e.op||"TURNS_DOWN"===e.op?[0,1,2]:"IS_RISING"===e.op||"IS_FALLING"===e.op||r?[0,1]:[0],i=[],a=(e,t)=>{for(let r of"CUSTOM"===e.type?en(e):[e])for(let e of t)i.push({ref:r,extra:e})};return a(e.left,o),"indicator"!==e.right.kind||(0,t.isUnaryOperator)(e.op)||a(e.right.ref,r?[0,1]:[0]),i}function em(e,t){let r=new Map;for(let{ref:o,extra:i}of eb(e)){let e=ef(o,t),a=o.barsAgo+i+function(e,t){let r=Math.max(1,e.period);if((0,u.esPatronDeVela)(e.type))return(0,u.miraLaAnterior)(e.type)?2:1;switch(e.type){case"PREV_CLOSE":case"PSAR":return 2;case"SESSION_HIGH":case"SESSION_LOW":case"SESSION_OPEN":case"SESSION_CLOSE":return null!==t.minutos&&t.minutos>=1440?2:1;case"SMA":case"EMA":case"SMMA":case"LWMA":case"CCI":case"WILLIAMS_R":case"STDDEV":case"HIGHEST":case"LOWEST":return r;case"RSI":case"ATR":case"STOCH_K":case"DEMARKER":case"MFI":case"ROC":return r+1;case"RVI":case"STOCH_D":return r+3;case"ADX":return 2*r;case"MACD":return(0,w.unpackMacdPeriod)(e.period).slow;case"MACD_SIGNAL":case"MACD_HIST":{let{slow:t,signal:r}=(0,w.unpackMacdSignalPeriod)(e.period);return t+r}case"AO":return 34;case"AC":return 39;case"TRIX":return 3*r+1;case"BB_UPPER":case"BB_MIDDLE":case"BB_LOWER":case"BB_WIDTH":return(0,w.unpackBollingerPeriod)(e.period).period;case"KELTNER_UPPER":case"KELTNER_LOWER":{let{emaPeriod:t,atrPeriod:r}=(0,w.unpackKeltnerPeriod)(e.period);return Math.max(t,r+1)}case"CHAIKIN_VOL":return r+11;case"ICHIMOKU_TENKAN":return l.ICHIMOKU_TENKAN_PERIOD;case"ICHIMOKU_KIJUN":return l.ICHIMOKU_KIJUN_PERIOD;case"ICHIMOKU_SENKOU_A":return l.ICHIMOKU_KIJUN_PERIOD+l.ICHIMOKU_DESPLAZAMIENTO;case"ICHIMOKU_SENKOU_B":return l.ICHIMOKU_SENKOU_B_PERIOD+l.ICHIMOKU_DESPLAZAMIENTO;default:return 1}}(o,e);if(0===e.n&&a<=1)continue;let s=r.get(e.n);(!s||s.velas<a)&&r.set(e.n,{serie:e,velas:a})}return[...r.values()].sort((e,t)=>e.serie.n-t.serie.n).map(({serie:e,velas:t})=>`BFX_Hay(${e.simbolo}, ${e.periodoEnum}, ${0===e.n?`${1+t}`:`${e.base} + ${t}`})`)}let eg={open:"iOpen",high:"iHigh",low:"iLow",close:"iClose"},ey={open:"MODE_OPEN",high:"MODE_HIGH",low:"MODE_LOW",close:"MODE_CLOSE"};function e_(e,t,r,o){let i=(e,i=0)=>{var a;return a=((e=0)=>ep(t,o+e))(i),"mql5"===r.lengua&&t.n>0?`BFX_Precio(${t.simbolo}, ${t.periodo}, ${ey[e]}, ${a})`:`${eg[e]}(${t.simbolo}, ${t.periodo}, ${a})`};if((0,u.esPatronDeVela)(e.type)){var a=e.type;return`((${(0,u.expresionDePatron)(a,{precio:(e,t)=>i(e,t),abs:e=>`MathAbs(${e})`,max:(e,t)=>`MathMax(${e}, ${t})`,min:(e,t)=>`MathMin(${e}, ${t})`,y:"&&",o:"||"})}) ? 1.0 : 0.0)`}switch(e.type){case"CLOSE":return i("close");case"OPEN":return i("open");case"HIGH":return i("high");case"LOW":return i("low");case"PREV_CLOSE":return i("close",1);case"RANGE":return`(${i("high")} - ${i("low")})`;case"BODY":return`MathAbs(${i("close")} - ${i("open")})`;case"ROC":return`(((${i("close")} - ${i("close",e.period)}) / ${i("close",e.period)}) * 100.0)`;case"SESSION_HIGH":return`BFX_Sesion(${t.simbolo}, ${t.periodoEnum}, MODE_HIGH, ${((e=0)=>ep(t,o+e))()})`;case"SESSION_LOW":return`BFX_Sesion(${t.simbolo}, ${t.periodoEnum}, MODE_LOW, ${((e=0)=>ep(t,o+e))()})`;case"SESSION_OPEN":return`BFX_Sesion(${t.simbolo}, ${t.periodoEnum}, MODE_OPEN, ${((e=0)=>ep(t,o+e))()})`;case"SESSION_CLOSE":return`BFX_Sesion(${t.simbolo}, ${t.periodoEnum}, MODE_CLOSE, ${((e=0)=>ep(t,o+e))()})`;case"TRIX":return`BFX_Trix(${t.simbolo}, ${t.periodoEnum}, ${e.period}, ${((e=0)=>ep(t,o+e))()})`;case"CHAIKIN_VOL":return`BFX_ChaikinVol(${t.simbolo}, ${t.periodoEnum}, ${e.period}, ${((e=0)=>ep(t,o+e))()})`;case"HOUR":case"DAY_OF_WEEK":{let i="mql5"===r.lengua&&t.n>0?`BFX_Tiempo(${t.simbolo}, ${t.periodoEnum}, ${((e=0)=>ep(t,o+e))()})`:`iTime(${t.simbolo}, ${t.periodo}, ${((e=0)=>ep(t,o+e))()})`;return"HOUR"===e.type?`BFX_Hora(${i})`:`BFX_DiaIso(${i})`}case"HIGHEST":return`BFX_Extremo(${t.simbolo}, ${t.periodoEnum}, ${e.period}, true, ${((e=0)=>ep(t,o+e))()})`;case"LOWEST":return`BFX_Extremo(${t.simbolo}, ${t.periodoEnum}, ${e.period}, false, ${((e=0)=>ep(t,o+e))()})`;case"ICHIMOKU_TENKAN":return ek(t,l.ICHIMOKU_TENKAN_PERIOD,((e=0)=>ep(t,o+e))());case"ICHIMOKU_KIJUN":return ek(t,l.ICHIMOKU_KIJUN_PERIOD,((e=0)=>ep(t,o+e))());case"ICHIMOKU_SENKOU_A":{let e=((e=0)=>ep(t,o+e))(l.ICHIMOKU_DESPLAZAMIENTO);return`((${ek(t,l.ICHIMOKU_TENKAN_PERIOD,e)} + ${ek(t,l.ICHIMOKU_KIJUN_PERIOD,e)}) / 2.0)`}case"ICHIMOKU_SENKOU_B":return ek(t,l.ICHIMOKU_SENKOU_B_PERIOD,((e=0)=>ep(t,o+e))(l.ICHIMOKU_DESPLAZAMIENTO));case"ADX":return`BFX_Adx(${t.simbolo}, ${t.periodoEnum}, ${e.period}, ${((e=0)=>ep(t,o+e))()})`;case"RVI":return`BFX_Rvi(${t.simbolo}, ${t.periodoEnum}, ${e.period}, ${((e=0)=>ep(t,o+e))()})`;default:return null}}function ew(e,t,r,o){return`((indicators.max(${e}, ${t}, OfferSide.BID, IIndicators.AppliedPrice.HIGH, ${r}, ${o}) + indicators.min(${e}, ${t}, OfferSide.BID, IIndicators.AppliedPrice.LOW, ${r}, ${o})) / 2.0)`}function ek(e,t,r){return`BFX_Medio(${e.simbolo}, ${e.periodoEnum}, ${t}, ${r})`}function eS(e,t,r,o){let i,a,{fast:s,slow:n,signal:l}="MACD"===e.type?{...(0,w.unpackMacdPeriod)(e.period),signal:9}:(0,w.unpackMacdSignalPeriod)(e.period);if("mql4"===r.lengua)i=`iMACD(${t.simbolo}, ${t.periodo}, ${s}, ${n}, ${l}, PRICE_CLOSE, MODE_MAIN, ${o})`,a=`BFX_MacdSenal(${t.simbolo}, ${t.periodoEnum}, ${s}, ${n}, ${l}, ${o})`;else{let d=r.usos.find(e=>e.serie===t.n&&e.clave===eT(s,n,l));if(!d)return`0.0 /* BotFactoryFX: unknown indicator ${e.type} */`;i=`GetIndicatorValue(${d.handle}, ${o}, 0)`,a=`BFX_MacdSenal(${d.handle}, ${n}, ${l}, ${o})`}return"MACD"===e.type?i:"MACD_SIGNAL"===e.type?a:`(${i} - ${a})`}function eT(e,t,r){return`MACD-${e}-${t}-${r}`}function e$(e){return(0,c.bloquesQueLee)(e).some(e=>e.conditions.some(e=>eb(e).some(({ref:e})=>(0,t.esDelReloj)(e.type))))}function eE(e,r){let o=function(e){let r=new Set;for(let o of(0,c.bloquesQueLee)(e))for(let e of o.conditions)for(let{ref:o}of eb(e))("TRIX"===o.type||"CHAIKIN_VOL"===o.type)&&r.add(o.type),o.type.startsWith("SESSION_")&&r.add("SESSION"),o.type.startsWith("ICHIMOKU_")&&r.add("MEDIO"),("HIGHEST"===o.type||"LOWEST"===o.type)&&r.add("EXTREMO"),"ADX"===o.type&&r.add("ADX"),"RVI"===o.type&&r.add("RVI"),("MACD_SIGNAL"===o.type||"MACD_HIST"===o.type)&&r.add("MACD_SENAL"),(0,t.esDelReloj)(o.type)&&r.add("RELOJ");return r}(e),i=[];if(r.otras.length>0&&i.push(`//+------------------------------------------------------------------+
//| The other series: which of their bars had CLOSED when this        |
//| chart's bar did. It is how the backtest read them.                |
//+------------------------------------------------------------------+
// When a bar that opens at \`abre\` closes. A month closes on the 1st of the
// next one, however many days it has.
datetime BFX_CierreDe(datetime abre, ENUM_TIMEFRAMES tf) {
  if (tf != PERIOD_MN1) return abre + PeriodSeconds(tf);
  MqlDateTime d;
  TimeToStruct(abre, d);
  d.day = 1; d.hour = 0; d.min = 0; d.sec = 0;
  d.mon += 1;
  if (d.mon > 12) { d.mon = 1; d.year += 1; }
  return StructToTime(d);
}

// The shift of the last bar of (sym, tf) that had closed by \`cierre\`. Never
// one still forming. -1 while its history is not there yet.
int BFX_UltimaCerrada(string sym, ENUM_TIMEFRAMES tf, datetime cierre) {
  int total = iBars(sym, tf);
  if (total <= 0) return -1;
  int b = iBarShift(sym, tf, cierre - 1, false);
  if (b < 0) return -1;
  while (b < total) {
    datetime abre = iTime(sym, tf, b);
    if (abre == 0) return -1;
    if (BFX_CierreDe(abre, tf) <= cierre) return b;
    b++;
  }
  return -1;
}`),eI(e)&&i.push(`//+------------------------------------------------------------------+
//| A division in a custom formula. The backtest gives no value to a  |
//| formula that divides by zero, or whose quotient is not a number,  |
//| and a condition without a value is false. MetaTrader would stop   |
//| the robot on a division by zero: this marks the condition instead.|
//+------------------------------------------------------------------+
bool BFX_SinValorAun() {
  g_bfxSinValor = false;
  return(true);
}

double BFX_Div(double a, double b) {
  if (b == 0.0) { g_bfxSinValor = true; return(0.0); }
  double q = a / b;
  if (!MathIsValidNumber(q)) { g_bfxSinValor = true; return(0.0); }
  return(q);
}`),(0,c.bloquesQueLee)(e).some(e=>e.conditions.some(e=>em(e,r).length>0))&&i.push(`//+------------------------------------------------------------------+
//| Does (sym, tf) hold \`barras\` bars? With fewer, the backtest had   |
//| no value for the condition that asks, and a condition without a   |
//| value is false. It matters at the start of the Strategy Tester,   |
//| which begins with little history behind it.                       |
//+------------------------------------------------------------------+
bool BFX_Hay(string sym, ENUM_TIMEFRAMES tf, int barras) {
  return iBars(sym, tf) >= barras;
}`),"mql5"===r.lengua&&(r.otras.length>0||o.has("SESSION"))&&i.push(`//+------------------------------------------------------------------+
//| A price of another series. A read that fails is missing data, not |
//| a zero: it is flagged, and the bar is retried on the next tick.   |
//+------------------------------------------------------------------+
double BFX_Precio(string sym, ENUM_TIMEFRAMES tf, int campo, int shift) {
  double v[];
  int n = -1;
  if (shift >= 0) {
    if (campo == MODE_OPEN) n = CopyOpen(sym, tf, shift, 1, v);
    else if (campo == MODE_HIGH) n = CopyHigh(sym, tf, shift, 1, v);
    else if (campo == MODE_LOW) n = CopyLow(sym, tf, shift, 1, v);
    else n = CopyClose(sym, tf, shift, 1, v);
  }
  if (n != 1) { g_faltaDato = true; return 0.0; }
  return v[0];
}`),o.has("RELOJ")&&(i.push(`//+------------------------------------------------------------------+
//| The hour (0-23) a bar opens at, and its day of the week (1 Monday |
//| ... 7 Sunday), on the clock the backtest read them on: the        |
//| server's clock minus ServerUtcOffsetHours. See the header.        |
//+------------------------------------------------------------------+
double BFX_Hora(datetime t) {
  double s = (double)t - ServerUtcOffsetHours * 3600.0;
  return MathFloor((s - MathFloor(s / 86400.0) * 86400.0) / 3600.0);
}
// 1 January 1970 was a Thursday: day 0 is ISO day 4.
double BFX_DiaIso(datetime t) {
  double d = MathFloor(((double)t - ServerUtcOffsetHours * 3600.0) / 86400.0) + 3.0;
  return d - MathFloor(d / 7.0) * 7.0 + 1.0;
}`),"mql5"===r.lengua&&r.otras.length>0&&i.push(`// When a bar of another series opened. A read that fails is missing data, not
// 1 January 1970: it is flagged, and the bar is retried on the next tick.
datetime BFX_Tiempo(string sym, ENUM_TIMEFRAMES tf, int shift) {
  datetime v[];
  if (shift < 0 || CopyTime(sym, tf, shift, 1, v) != 1) { g_faltaDato = true; return 0; }
  return v[0];
}`)),o.has("SESSION")){let e="mql5"===r.lengua,t=(t,r)=>e?`BFX_Precio(sym, tf, ${t}, ${r})`:`${({MODE_OPEN:"iOpen",MODE_HIGH:"iHigh",MODE_LOW:"iLow",MODE_CLOSE:"iClose"})[t]}(sym, tf, ${r})`,o=`  if (shift < 0 || shift + 1 >= iBars(sym, tf)) { g_faltaDato = true; return 0.0; }
  if (campo == MODE_OPEN) return ${t("MODE_OPEN","shift + 1")};
  if (campo == MODE_HIGH) return ${t("MODE_HIGH","shift + 1")};
  if (campo == MODE_LOW) return ${t("MODE_LOW","shift + 1")};
  return ${t("MODE_CLOSE","shift + 1")};`;i.push(r.sesionIntradia?`//+------------------------------------------------------------------+
//| Yesterday's level, as the backtest takes it: from the UTC day     |
//| before the one that holds the bar being read, made of the bars of |
//| the series itself. A bar's UTC day is its time on the server's    |
//| clock minus ServerUtcOffsetHours: see the header. On a daily or   |
//| longer series it is simply the bar before it.                     |
//+------------------------------------------------------------------+
int BFX_DiaUtc(datetime t) {
  return (int)MathFloor((t - ServerUtcOffsetHours * 3600) / 86400.0);
}

// The last day built, so that a day is walked once and not on every bar.
string   g_bfxSesionSym   = "";
int      g_bfxSesionTf    = -1;
int      g_bfxSesionDia   = 0;
double   g_bfxSesionAbre  = 0;
double   g_bfxSesionAlto  = 0;
double   g_bfxSesionBajo  = 0;
double   g_bfxSesionCierra = 0;

double BFX_Sesion(string sym, ENUM_TIMEFRAMES tf, int campo, int shift) {
  if (PeriodSeconds(tf) >= PeriodSeconds(PERIOD_D1)) {
${o.replace(/^ {2}/gm,"    ")}
  }
  int total = iBars(sym, tf);
  if (shift < 0 || shift >= total) { g_faltaDato = true; return 0.0; }
  int hoy = BFX_DiaUtc(iTime(sym, tf, shift));
  if (sym != g_bfxSesionSym || (int)tf != g_bfxSesionTf || hoy != g_bfxSesionDia) {
    // Past the bars of that day, to the newest bar of the day before it.
    int b = shift;
    while (b < total && BFX_DiaUtc(iTime(sym, tf, b)) == hoy) b++;
    // The first day of the history has no day before it.
    if (b >= total) { g_faltaDato = true; return 0.0; }
    int ayer = BFX_DiaUtc(iTime(sym, tf, b));
    double cierra = ${t("MODE_CLOSE","b")};
    double alto = ${t("MODE_HIGH","b")};
    double bajo = ${t("MODE_LOW","b")};
    double abre = ${t("MODE_OPEN","b")};
    for (b++; b < total && BFX_DiaUtc(iTime(sym, tf, b)) == ayer; b++) {
      alto = MathMax(alto, ${t("MODE_HIGH","b")});
      bajo = MathMin(bajo, ${t("MODE_LOW","b")});
      abre = ${t("MODE_OPEN","b")};
    }
    // A price not there yet (a history still loading) is missing data, not a level.
    if (g_faltaDato || !(abre > 0) || !(alto > 0) || !(bajo > 0) || !(cierra > 0)) { g_faltaDato = true; return 0.0; }
    g_bfxSesionSym = sym;
    g_bfxSesionTf = (int)tf;
    g_bfxSesionDia = hoy;
    g_bfxSesionAbre = abre;
    g_bfxSesionAlto = alto;
    g_bfxSesionBajo = bajo;
    g_bfxSesionCierra = cierra;
  }
  if (campo == MODE_OPEN) return g_bfxSesionAbre;
  if (campo == MODE_HIGH) return g_bfxSesionAlto;
  if (campo == MODE_LOW) return g_bfxSesionBajo;
  return g_bfxSesionCierra;
}`:`//+------------------------------------------------------------------+
//| Yesterday's level, as the backtest takes it. On a daily or longer |
//| series, which is all this robot reads them on, the bar before.    |
//+------------------------------------------------------------------+
double BFX_Sesion(string sym, ENUM_TIMEFRAMES tf, int campo, int shift) {
${o}
}`)}if(o.has("MEDIO")){let e="mql5"===r.lengua?`  double altos[];
  double bajos[];
  if (CopyHigh(sym, tf, shift, n, altos) != n || CopyLow(sym, tf, shift, n, bajos) != n) { g_faltaDato = true; return 0.0; }
  double alto = altos[0];
  double bajo = bajos[0];
  for (int i = 1; i < n; i++) {
    alto = MathMax(alto, altos[i]);
    bajo = MathMin(bajo, bajos[i]);
  }`:`  double alto = iHigh(sym, tf, shift);
  double bajo = iLow(sym, tf, shift);
  for (int i = 1; i < n; i++) {
    alto = MathMax(alto, iHigh(sym, tf, shift + i));
    bajo = MathMin(bajo, iLow(sym, tf, shift + i));
  }`;i.push(`//+------------------------------------------------------------------+
//| Ichimoku, as the backtest computes it: the midpoint of the        |
//| highest high and the lowest low of the n bars up to \`shift\`.      |
//| Tenkan is 9 bars, Kijun 26, Senkou B 52, and Senkou A the mean of |
//| Tenkan and Kijun. The cloud is the classic one: Senkou A and B as |
//| computed 26 bars earlier, the cloud drawn under the bar read.     |
//| Computed here rather than read from iIchimoku's shifted buffers.  |
//+------------------------------------------------------------------+
double BFX_Medio(string sym, ENUM_TIMEFRAMES tf, int n, int shift) {
  if (shift < 0 || n < 1 || iBars(sym, tf) < shift + n) { g_faltaDato = true; return 0.0; }
${e}
  return (alto + bajo) / 2.0;
}`)}if(o.has("EXTREMO")){let e="mql5"===r.lengua?`  double v[];
  if ((alto ? CopyHigh(sym, tf, shift, n, v) : CopyLow(sym, tf, shift, n, v)) != n) { g_faltaDato = true; return 0.0; }
  double e = v[0];
  for (int i = 1; i < n; i++) e = alto ? MathMax(e, v[i]) : MathMin(e, v[i]);`:`  double e = alto ? iHigh(sym, tf, shift) : iLow(sym, tf, shift);
  for (int i = 1; i < n; i++)
    e = alto ? MathMax(e, iHigh(sym, tf, shift + i)) : MathMin(e, iLow(sym, tf, shift + i));`;i.push(`//+------------------------------------------------------------------+
//| Highest high (alto) or lowest low of the n bars up to \`shift\`,    |
//| that bar included, as the backtest computes it.                   |
//+------------------------------------------------------------------+
double BFX_Extremo(string sym, ENUM_TIMEFRAMES tf, int n, bool alto, int shift) {
  if (shift < 0 || n < 1 || iBars(sym, tf) < shift + n) { g_faltaDato = true; return 0.0; }
${e}
  return e;
}`)}if(o.has("MACD_SENAL")){let e="mql5"===r.lengua?"double BFX_MacdSenal(int macd, int lenta, int senal, int shift) {\n  int hay = BarsCalculated(macd) - lenta + 1 - shift;":"double BFX_MacdSenal(string sym, ENUM_TIMEFRAMES tf, int rapida, int lenta, int senal, int shift) {\n  int hay = iBars(sym, tf) - lenta + 1 - shift;",t="mql5"===r.lengua?`  double linea[];
  ArraySetAsSeries(linea, true);               // linea[i] is the bar at shift + i
  if (CopyBuffer(macd, 0, shift, n, linea) != n) { g_faltaDato = true; return 0.0; }
  double ema = 0.0;
  for (int i = n - 1; i >= n - senal; i--) ema += linea[i];
  ema /= senal;                                // seeded with the mean, as the backtest
  for (int i = n - senal - 1; i >= 0; i--) ema = linea[i] * k + ema * (1.0 - k);`:`  double ema = 0.0;
  for (int i = n - 1; i >= n - senal; i--) ema += iMACD(sym, tf, rapida, lenta, senal, PRICE_CLOSE, MODE_MAIN, shift + i);
  ema /= senal;                                // seeded with the mean, as the backtest
  for (int i = n - senal - 1; i >= 0; i--)
    ema = iMACD(sym, tf, rapida, lenta, senal, PRICE_CLOSE, MODE_MAIN, shift + i) * k + ema * (1.0 - k);`;i.push(`//+------------------------------------------------------------------+
//| The MACD signal as the backtest takes it: the EMA of the MACD     |
//| line. MetaTrader's own signal line is an SMA of it, a different   |
//| line that crosses the MACD at other bars.                         |
//+------------------------------------------------------------------+
${e}
  // \`hay\`: MACD values from \`shift\` back. The backtest has none until the
  // slow EMA has its bars, and seeds the signal on the first ones.
  if (senal < 1 || shift < 0 || hay < senal) { g_faltaDato = true; return 0.0; }
  double k = 2.0 / (senal + 1.0);
  // The backtest runs this EMA from the start of its history. Walking back
  // until that start weighs less than 1e-12 gives the same value; with less
  // history than that, it starts where the backtest starts.
  int n = senal + (int)MathCeil(MathLog(1e-12) / MathLog(1.0 - k));
  if (n > hay) n = hay;
${t}
  return ema;
}`)}if(o.has("ADX")){let e="mql5"===r.lengua?`
  double altos[];
  double bajos[];
  double cierres[];
  ArraySetAsSeries(altos, true);               // [i] is the bar at shift + i
  ArraySetAsSeries(bajos, true);
  ArraySetAsSeries(cierres, true);
  if (CopyHigh(sym, tf, shift, n, altos) != n || CopyLow(sym, tf, shift, n, bajos) != n
      || CopyClose(sym, tf, shift, n, cierres) != n) { g_faltaDato = true; return 0.0; }`:"",t=(e,t)=>"mql5"===r.lengua?`${e}[${t}]`:`${({altos:"iHigh",bajos:"iLow",cierres:"iClose"})[e]}(sym, tf, shift + ${t})`;i.push(`//+------------------------------------------------------------------+
//| ADX, Wilder's, as the backtest computes it: true range, +DM and   |
//| -DM each smoothed with Wilder's average (1/p), and the DX         |
//| smoothed again the same way, each seeded with the mean of its     |
//| first p values. MetaTrader's iADX is another indicator: it        |
//| smooths each bar's +DM/TR and -DM/TR, and the DX, with an EMA.    |
//+------------------------------------------------------------------+
double BFX_Adx(string sym, ENUM_TIMEFRAMES tf, int p, int shift) {
  if (p < 1) return 0.0;
  // The backtest has an ADX from its bar 2p - 1 on.
  int hay = iBars(sym, tf) - shift;
  if (shift < 0 || hay < 2 * p) { g_faltaDato = true; return 0.0; }
  // It runs both averages from the start of its history. Walking back until
  // that start weighs less than 1e-16 gives the same value; with less history
  // than that, it starts where the backtest starts.
  int n = 2 * p;
  if (p > 1) n += (int)MathCeil(MathLog(1e-16) / MathLog((p - 1.0) / p));
  if (n > hay) n = hay;${e}
  double sTr = 0.0, sMas = 0.0, sMenos = 0.0, adx = 0.0;
  int c = 0, cDx = 0;
  // The oldest bar only lends its prices to the next one: it has no bar before it.
  double altoAntes = ${t("altos","n - 1")};
  double bajoAntes = ${t("bajos","n - 1")};
  double cierreAntes = ${t("cierres","n - 1")};
  for (int i = n - 2; i >= 0; i--) {           // oldest to newest, each bar read once
    double alto = ${t("altos","i")};
    double bajo = ${t("bajos","i")};
    double tr = MathMax(alto - bajo, MathMax(MathAbs(alto - cierreAntes), MathAbs(bajo - cierreAntes)));
    double sube = alto - altoAntes;
    double baja = bajoAntes - bajo;
    double mas = (sube > baja && sube > 0) ? sube : 0.0;
    double menos = (baja > sube && baja > 0) ? baja : 0.0;
    altoAntes = alto;
    bajoAntes = bajo;
    cierreAntes = ${t("cierres","i")};
    if (c < p) {
      sTr += tr; sMas += mas; sMenos += menos; c++;
      if (c < p) continue;
      sTr /= p; sMas /= p; sMenos /= p;
    } else {
      sTr = (sTr * (p - 1) + tr) / p;
      sMas = (sMas * (p - 1) + mas) / p;
      sMenos = (sMenos * (p - 1) + menos) / p;
    }
    double dx = 0.0;
    if (sTr != 0.0) {
      double diMas = (sMas / sTr) * 100.0;
      double diMenos = (sMenos / sTr) * 100.0;
      double suma = diMas + diMenos;
      if (suma != 0.0) dx = (MathAbs(diMas - diMenos) / suma) * 100.0;
    }
    if (cDx < p) { adx += dx; cDx++; if (cDx == p) adx /= p; }
    else adx = (adx * (p - 1) + dx) / p;
  }
  return adx;
}`)}if(o.has("RVI")){let e=e=>`${e("i")} + 2.0 * ${e("i + 1")} + 2.0 * ${e("i + 2")} + ${e("i + 3")}`,t="mql5"===r.lengua?`  double aperturas[];
  double altos[];
  double bajos[];
  double cierres[];
  ArraySetAsSeries(aperturas, true);           // [i] is the bar at shift + i
  ArraySetAsSeries(altos, true);
  ArraySetAsSeries(bajos, true);
  ArraySetAsSeries(cierres, true);
  if (CopyOpen(sym, tf, shift, n, aperturas) != n || CopyHigh(sym, tf, shift, n, altos) != n
      || CopyLow(sym, tf, shift, n, bajos) != n || CopyClose(sym, tf, shift, n, cierres) != n) { g_faltaDato = true; return 0.0; }
  for (int i = p - 1; i >= 0; i--) {
    cuerpo += ${e(e=>`(cierres[${e}] - aperturas[${e}])`)};
    rango += ${e(e=>`(altos[${e}] - bajos[${e}])`)};
  }`:`  for (int i = p - 1; i >= 0; i--) {
    cuerpo += ${e(e=>`(iClose(sym, tf, shift + ${e}) - iOpen(sym, tf, shift + ${e}))`)};
    rango += ${e(e=>`(iHigh(sym, tf, shift + ${e}) - iLow(sym, tf, shift + ${e}))`)};
  }`;i.push(`//+------------------------------------------------------------------+
//| RVI, as the backtest computes it: each bar's body (close minus    |
//| open) weighted 1-2-2-1 with its three bars before, summed over p  |
//| bars, over the same sum of the ranges; 0 when the bars have no    |
//| range. MetaTrader's iRVI has the same weights but not that 0, and |
//| the backtest's order of the sums is kept to the last decimal.     |
//+------------------------------------------------------------------+
double BFX_Rvi(string sym, ENUM_TIMEFRAMES tf, int p, int shift) {
  if (p < 1) return 0.0;
  // The backtest has an RVI from its bar p + 2 on: p + 3 bars.
  int n = p + 3;
  if (shift < 0 || iBars(sym, tf) < shift + n) { g_faltaDato = true; return 0.0; }
  double cuerpo = 0.0;
  double rango = 0.0;
${t}
  if (rango == 0.0) return 0.0;
  return cuerpo / rango;
}`)}if(o.has("TRIX")){let e="mql5"===r.lengua?"cierres[i]":"iClose(sym, tf, shift + i)",t="mql5"===r.lengua?`
  double cierres[];
  ArraySetAsSeries(cierres, true);             // cierres[i] is the bar at shift + i
  if (CopyClose(sym, tf, shift, n, cierres) != n) { g_faltaDato = true; return 0.0; }`:"";i.push(`//+------------------------------------------------------------------+
//| TRIX — percentage change of a triple-smoothed EMA, as the         |
//| backtest computes it: three EMAs one after the other, each seeded |
//| with the mean of its first p values. Neither MQL4 nor MQL5 has it |
//| with this definition, so it is written out here.                  |
//+------------------------------------------------------------------+
double BFX_Trix(string sym, ENUM_TIMEFRAMES tf, int p, int shift) {
  if (p < 1) return 0.0;
  // The backtest has a TRIX from its bar 3p on.
  int hay = iBars(sym, tf) - shift;
  if (shift < 0 || hay < 3 * p + 1) { g_faltaDato = true; return 0.0; }
  double k = 2.0 / (p + 1.0);
  // It runs the three EMAs from the start of its history. Walking back until
  // that start weighs less than 1e-20 gives the same value; with less
  // history than that, it starts where the backtest starts.
  int n = 3 * p + (int)MathCeil(MathLog(1e-20) / MathLog(1.0 - k));
  if (n > hay) n = hay;${t}
  double s1 = 0.0, s2 = 0.0, s3 = 0.0, e1 = 0.0, e2 = 0.0, e3 = 0.0, antes = 0.0, ahora = 0.0;
  int c1 = 0, c2 = 0, c3 = 0;
  for (int i = n - 1; i >= 0; i--) {           // oldest to newest
    double c = ${e};
    if (c1 < p) { s1 += c; c1++; if (c1 < p) continue; e1 = s1 / p; }
    else e1 = c * k + e1 * (1.0 - k);
    if (c2 < p) { s2 += e1; c2++; if (c2 < p) continue; e2 = s2 / p; }
    else e2 = e1 * k + e2 * (1.0 - k);
    if (c3 < p) { s3 += e2; c3++; if (c3 < p) continue; e3 = s3 / p; }
    else e3 = e2 * k + e3 * (1.0 - k);
    antes = ahora;
    ahora = e3;
  }
  if (antes == 0.0) return 0.0;
  return ((ahora - antes) / antes) * 100.0;
}`)}return(o.has("CHAIKIN_VOL")&&i.push(`//+------------------------------------------------------------------+
//| Chaikin Volatility — how much the EMA of the range (high minus    |
//| low) changed over ten bars, on a window of p + 10 ranges as the   |
//| backtest takes it. The Chaikin that MT5 does ship is a different  |
//| indicator, the accumulation oscillator.                           |
//+------------------------------------------------------------------+
double BFX_ChaikinVol(string sym, ENUM_TIMEFRAMES tf, int p, int shift) {
  int atras = 10;                              // the ten bars of the change
  if (p < 1) return 0.0;
  int n = p + atras;
  if (shift < 0 || iBars(sym, tf) < shift + n) { g_faltaDato = true; return 0.0; }
  double k = 2.0 / (p + 1.0);
  double suma = 0;
  for (int i = 0; i < p; i++) {
    int b = shift + n - 1 - i;
    suma += iHigh(sym, tf, b) - iLow(sym, tf, b);
  }
  double ema = suma / p;                       // seeded with the mean, as the backtest
  double antes = ema;                          // ten bars before the last one
  for (int i = p; i < n; i++) {
    int b = shift + n - 1 - i;
    double rango = iHigh(sym, tf, b) - iLow(sym, tf, b);
    ema = rango * k + ema * (1.0 - k);
  }
  if (antes == 0.0) return 0.0;
  return ((ema - antes) / antes) * 100.0;
}`),0===i.length)?"":`
${i.join("\n\n")}
`}function ev(e,t,r){if(!e.expression)return r;let o=(0,a.parseCached)(e.expression);if(!o.ok)return r;let i=o=>{switch(o.kind){case"number":return`${o.value}`;case"negate":return`(-${i(o.operand)})`;case"binary":return"/"===o.op?`BFX_Div(${i(o.left)}, ${i(o.right)})`:`(${i(o.left)} ${o.op} ${i(o.right)})`;case"indicator":return t({type:o.type,period:o.period,barsAgo:o.barsAgo+e.barsAgo,seriesId:e.seriesId});case"call":{let e=o.args.map(i);switch(o.name){case"abs":return`MathAbs(${e[0]})`;case"sqrt":return`MathSqrt(${e[0]})`;case"max":return`MathMax(${e[0]}, ${e[1]})`;case"min":return`MathMin(${e[0]}, ${e[1]})`}return r}}};return i(o.ast)}function ex(e){let r=e=>{if("CUSTOM"!==e.type||!e.expression)return!1;let t=(0,a.parseCached)(e.expression);if(!t.ok)return!1;let r=e=>{switch(e.kind){case"binary":return"/"===e.op||r(e.left)||r(e.right);case"negate":return r(e.operand);case"call":return e.args.some(r);default:return!1}};return r(t.ast)};return r(e.left)||"indicator"===e.right.kind&&!(0,t.isUnaryOperator)(e.op)&&r(e.right.ref)}function eI(e){return[e.entryLong,e.entryShort,e.exit].some(e=>e.conditions.some(ex))}function eO(e,r,o=0){return"mql4"===r.lengua?function e(t,r,o=0){let i=t.barsAgo+o;if("CUSTOM"===t.type)return ev({...t,barsAgo:i},t=>e(t,r),`0.0 /* custom formula "${t.label??""}" could not be read */`);let a=ef(t,r),s=e_(t,a,r,i);if(null!==s)return s;let n=a.simbolo,d=a.periodo,h=ep(a,i);switch(t.type){case"SMA":return`iMA(${n}, ${d}, ${t.period}, 0, MODE_SMA, PRICE_CLOSE, ${h})`;case"EMA":return`iMA(${n}, ${d}, ${t.period}, 0, MODE_EMA, PRICE_CLOSE, ${h})`;case"SMMA":return`iMA(${n}, ${d}, ${t.period}, 0, MODE_SMMA, PRICE_CLOSE, ${h})`;case"LWMA":return`iMA(${n}, ${d}, ${t.period}, 0, MODE_LWMA, PRICE_CLOSE, ${h})`;case"RSI":return`iRSI(${n}, ${d}, ${t.period}, PRICE_CLOSE, ${h})`;case"ATR":return`iATR(${n}, ${d}, ${t.period}, ${h})`;case"PSAR":return`iSAR(${n}, ${d}, ${l.PSAR_PASO}, ${l.PSAR_MAXIMO}, ${h})`;case"STOCH_K":return`iStochastic(${n}, ${d}, ${t.period}, 3, 1, MODE_SMA, 0, MODE_MAIN, ${h})`;case"STOCH_D":return`iStochastic(${n}, ${d}, ${t.period}, 3, 1, MODE_SMA, 0, MODE_SIGNAL, ${h})`;case"CCI":return`iCCI(${n}, ${d}, ${t.period}, PRICE_TYPICAL, ${h})`;case"WILLIAMS_R":return`iWPR(${n}, ${d}, ${t.period}, ${h})`;case"MFI":return`iMFI(${n}, ${d}, ${t.period}, ${h})`;case"DEMARKER":return`iDeMarker(${n}, ${d}, ${t.period}, ${h})`;case"MACD":case"MACD_SIGNAL":case"MACD_HIST":return eS(t,a,r,h);case"AO":return`iAO(${n}, ${d}, ${h})`;case"AC":return`iAC(${n}, ${d}, ${h})`;case"STDDEV":return`iStdDev(${n}, ${d}, ${t.period}, 0, MODE_SMA, PRICE_CLOSE, ${h})`;case"BB_UPPER":return`iBands(${n}, ${d}, ${(0,w.unpackBollingerPeriod)(t.period).period}, ${(0,w.unpackBollingerPeriod)(t.period).dev}, 0, PRICE_CLOSE, MODE_UPPER, ${h})`;case"BB_MIDDLE":return`iBands(${n}, ${d}, ${(0,w.unpackBollingerPeriod)(t.period).period}, ${(0,w.unpackBollingerPeriod)(t.period).dev}, 0, PRICE_CLOSE, MODE_MAIN, ${h})`;case"BB_LOWER":return`iBands(${n}, ${d}, ${(0,w.unpackBollingerPeriod)(t.period).period}, ${(0,w.unpackBollingerPeriod)(t.period).dev}, 0, PRICE_CLOSE, MODE_LOWER, ${h})`;case"BB_WIDTH":{let{period:e,dev:r}=(0,w.unpackBollingerPeriod)(t.period);return`((iBands(${n}, ${d}, ${e}, ${r}, 0, PRICE_CLOSE, MODE_UPPER, ${h}) - iBands(${n}, ${d}, ${e}, ${r}, 0, PRICE_CLOSE, MODE_LOWER, ${h})) / iBands(${n}, ${d}, ${e}, ${r}, 0, PRICE_CLOSE, MODE_MAIN, ${h}))`}case"KELTNER_UPPER":case"KELTNER_LOWER":{let{emaPeriod:e,atrPeriod:r}=(0,w.unpackKeltnerPeriod)(t.period),o="KELTNER_UPPER"===t.type?"+":"-";return`(iMA(${n}, ${d}, ${e}, 0, MODE_EMA, PRICE_CLOSE, ${h}) ${o} ${l.KELTNER_MULTIPLIER} * iATR(${n}, ${d}, ${r}, ${h}))`}default:return`0.0 /* BotFactoryFX: unknown indicator ${t.type} */`}}(e,r,o):function e(r,o,i=0){let a=r.barsAgo+i;if("CUSTOM"===r.type)return ev({...r,barsAgo:a},t=>e(t,o),`0.0 /* custom formula "${r.label??""}" could not be read */`);let s=ef(r,o),n=e_(r,s,o,a);if(null!==n)return n;let d=ep(s,a),h=e=>o.usos.find(t=>t.serie===s.n&&e(t));switch(r.type){case"SMA":case"EMA":case"SMMA":case"LWMA":case"RSI":case"ATR":case"PSAR":case"STOCH_K":case"STOCH_D":case"CCI":case"WILLIAMS_R":case"DEMARKER":case"MFI":case"STDDEV":case"BB_UPPER":case"BB_MIDDLE":case"BB_LOWER":{let e=h(e=>e.clave===`${r.type}-${(0,t.periodoQueSeLee)(r.type,r.period)}`);if(!e)return`0.0 /* missing handle for ${eW(r)} */`;let o=0;return"BB_UPPER"===r.type?o=1:"BB_LOWER"===r.type?o=2:"STOCH_D"===r.type&&(o=1),`GetIndicatorValue(${e.handle}, ${d}, ${o})`}case"MACD":case"MACD_SIGNAL":case"MACD_HIST":return eS(r,s,o,d);case"AO":case"AC":{let e=h(e=>e.type===r.type);if(!e)return`0.0 /* BotFactoryFX: unknown indicator ${r.type} */`;return`GetIndicatorValue(${e.handle}, ${d}, 0)`}case"BB_WIDTH":{let e=h(e=>"BB_WIDTH"===e.type&&e.period===r.period);if(!e)return`0.0 /* BotFactoryFX: unknown indicator ${r.type} */`;return`((GetIndicatorValue(${e.handle}, ${d}, 1) - GetIndicatorValue(${e.handle}, ${d}, 2)) / GetIndicatorValue(${e.handle}, ${d}, 0))`}case"KELTNER_UPPER":case"KELTNER_LOWER":{let{emaPeriod:e,atrPeriod:t}=(0,w.unpackKeltnerPeriod)(r.period),o=h(t=>"EMA"===t.type&&t.period===e),i=h(e=>"ATR"===e.type&&e.period===t);if(!o||!i)return`0.0 /* BotFactoryFX: unknown indicator ${r.type} */`;let a="KELTNER_UPPER"===r.type?"+":"-";return`(GetIndicatorValue(${o.handle}, ${d}, 0) ${a} ${l.KELTNER_MULTIPLIER} * GetIndicatorValue(${i.handle}, ${d}, 0))`}default:return`0.0 /* BotFactoryFX: unknown indicator ${r.type} */`}}(e,r,o)}let eP={GREATER_THAN:">",LESS_THAN:"<",GREATER_EQUAL:">=",LESS_EQUAL:"<=",EQUAL:"EQUAL",CROSS_ABOVE:"CROSS_ABOVE",CROSS_BELOW:"CROSS_BELOW",IS_RISING:"IS_RISING",IS_FALLING:"IS_FALLING",TURNS_UP:"TURNS_UP",TURNS_DOWN:"TURNS_DOWN"};function eA(e,t,r){if(0===e.conditions.length)return`bool ${t}() { return false; }`;let o=eB(e,e=>{let t,o,i,a,s;return o=eP[e.op],i=(t=0)=>(function(e,t,r=0){return"constant"===e.kind?`(${e.value})`:eO(e.ref,t,r)})(e.right,r,t),t="EQUAL"===e.op?`(MathAbs(${((t=0)=>eO(e.left,r,t))()} - ${i()}) < 1e-9)`:"IS_RISING"===o||"IS_FALLING"===o?`(${((t=0)=>eO(e.left,r,t))()} ${"IS_RISING"===o?">":"<"} ${((t=0)=>eO(e.left,r,t))(1)})`:"TURNS_UP"===o||"TURNS_DOWN"===o?"TURNS_UP"===o?`(${((t=0)=>eO(e.left,r,t))(1)} <= ${((t=0)=>eO(e.left,r,t))(2)} && ${((t=0)=>eO(e.left,r,t))()} > ${((t=0)=>eO(e.left,r,t))(1)})`:`(${((t=0)=>eO(e.left,r,t))(1)} >= ${((t=0)=>eO(e.left,r,t))(2)} && ${((t=0)=>eO(e.left,r,t))()} < ${((t=0)=>eO(e.left,r,t))(1)})`:"CROSS_ABOVE"===o?`(${((t=0)=>eO(e.left,r,t))(1)} <= ${i(1)} && ${((t=0)=>eO(e.left,r,t))()} > ${i()})`:"CROSS_BELOW"===o?`(${((t=0)=>eO(e.left,r,t))(1)} >= ${i(1)} && ${((t=0)=>eO(e.left,r,t))()} < ${i()})`:`(${((t=0)=>eO(e.left,r,t))()} ${o} ${i()})`,s=0===(a=em(e,r)).length?t:`(${a.join(" && ")} && ${t})`,ex(e)?`(BFX_SinValorAun() && ${s} && !g_bfxSinValor)`:s});return`bool ${t}() {
  return ${o};
}`}function eB(e,t){let r=(e,t)=>"OR"===e?t.join(" || "):"NONE"===e?t.map(e=>`!${e}`).join(" && "):t.join(" && ");return r(e.op,(0,i.escribirPiezas)(e,e=>e.negated?`(!${t(e)})`:t(e),(e,t)=>`(${r(e,t)})`))}function eL(e){if(0===e.conditions.length)return"(no conditions)";let r=(0,i.escribirPiezas)(e,t.describeCondition,i.grupoEnUnaLinea);return"NONE"===e.op?`none of: ${r.join("; ")}`:r.join("AND"===e.op?" AND ":" OR ")}function eN(e,t,r,o=70){let i=[],a=t,s=!0;for(let t of e.split(/\s+/).filter(Boolean))!s&&a.length+1+t.length>o&&(i.push(a),a=r,s=!0),a+=(s?"":" ")+t,s=!1;return i.push(a),i}let eM=e=>e.replace(/["\\]/g,"");function eD(e,t,r){let o=Y(e,t.lengua,r);if(!o||0===t.otras.length)return"";let i="//+------------------------------------------------------------------+",a=[i,"//| REFERENCE SERIES — CHECK BEFORE TRADING","//|"];a.push(...eN("Besides the chart it runs on, this robot reads the series below. Each one: the name the strategy gives it, what was measured, and how this file asks your platform for it.","//| ","//| ")),a.push("//|");let s=Math.max(...t.otras.map(e=>e.id.length)),n=Math.max(...t.otras.map(e=>`${e.datos.symbol} ${e.datos.timeframe}`.length));for(let e of t.otras){let t=e.datos,r=`${t.symbol} ${t.timeframe}`.padEnd(n);a.push(`//|   ${t.id.padEnd(s)} → ${r} → setting ${e.simbolo}, ${e.constante}`),t.declaredTimeframe!==t.timeframe&&a.push(`//|   ${" ".repeat(s)}   (loaded as ${t.declaredTimeframe}; its bars are ${t.timeframe})`)}for(let e of(a.push("//|"),o.puntos))a.push(...eN(e,"//| - ","//|   "));for(let e of"mql4"===t.lengua?t.otras.filter(e=>eh.has(e.datos.timeframe)):[]){let t=e.datos,r=Number(t.timeframe.slice(1));a.push("//|"),a.push(...eN(`To give MetaTrader 4 the ${t.timeframe} history of ${t.symbol} (${t.id}): open an H1 chart of that symbol, attach the PeriodConverter script to it with multiplier ${r}, and keep that chart open while the robot runs. Its ${t.timeframe} bars follow your broker's server clock. Until the history exists the robot does not trade, and says so in the Experts log.`,"//| ","//| "))}return a.push(i),`${a.join("\n")}
`}function eC(e){if(0===e.otras.length)return"";let t=e.otras.map(e=>`${eM(e.datos.symbol)} ${e.datos.timeframe}`).join(", ");return`#property description "Also reads ${t}. Check the Ref*Symbol settings."
`}function eR(e){if(0===e.otras.length)return"";let t="mql4"===e.lengua?"extern":"input",r=["","//--- Reference series. The SYMBOL is a setting because brokers spell it","//--- differently (EURUSD, EURUSD.a, EURUSDm...). The TIMEFRAME is not: on","//--- another timeframe it is another strategy from the one that was measured."];for(let o of e.otras){let e=o.datos,i=o.simbolo.padEnd(15);r.push(`${t} string  ${i} = "${eM(e.symbol)}";   // ${o.simbolo}: ${eM(e.id)}, measured on ${eM(e.symbol)} ${e.timeframe}`),r.push(`const ENUM_TIMEFRAMES ${o.periodo} = ${o.constante};`)}return`${r.join("\n")}
`}function eF(e){return e.otras.map(e=>`int      ${e.base.padEnd(13)} = -1;     // ${eM(e.id)}: its last bar CLOSED when the chart's bar closed`).map(e=>`${e}
`).join("")}function eU(e){if(0===e.otras.length)return"";let t=["  // Reference series: each symbol must exist at this broker, and its history","  // is asked for now so that it is there by the first signal."];for(let r of e.otras){let o=r.datos,i=eM(o.id),a="mql4"===e.lengua?`!SymbolSelect(${r.simbolo}, true) || MarketInfo(${r.simbolo}, MODE_POINT) == 0`:`!SymbolExist(${r.simbolo}, bfxPropio) || !SymbolSelect(${r.simbolo}, true)`;"mql5"===e.lengua&&1===r.n&&t.push("  bool bfxPropio = false;"),t.push(`  if (${a}) {`),t.push(`    Print("BotFactoryFX: this broker has no symbol called ", ${r.simbolo}, " (series ${i}). Set ${r.simbolo} to the name it uses.");`),t.push(`    return${"mql4"===e.lengua?"(INIT_PARAMETERS_INCORRECT)":" INIT_PARAMETERS_INCORRECT"};`),t.push("  }"),"mql4"===e.lengua&&eh.has(o.timeframe)?(t.push(`  if (iBars(${r.simbolo}, ${r.periodo}) <= 0) {`),t.push(`    Print("BotFactoryFX: MetaTrader 4 has no ${o.timeframe} history of ", ${r.simbolo}, " (series ${i}). The robot will not trade until it has: build it on an offline chart, as the header of this file explains.");`),t.push("  }")):t.push(`  iBars(${r.simbolo}, ${r.periodo});`)}return`${t.join("\n")}
`}function eH(e){if(0===e.otras.length)return"";let t=["","  // The other series: on each, the last bar that had CLOSED when this chart's","  // bar 1 closed — never one still forming. While a history is not there yet,","  // this bar is retried on the next tick.",`  datetime bfxCierre = BFX_CierreDe(iTime(_Symbol, _Period, 1), ${e.principal.periodoEnum});`];for(let r of e.otras)"mql5"===e.lengua&&t.push(`  if (!SeriesInfoInteger(${r.simbolo}, ${r.periodo}, SERIES_SYNCHRONIZED)) return;`),t.push(`  ${r.base} = BFX_UltimaCerrada(${r.simbolo}, ${r.periodo}, bfxCierre);`),t.push(`  if (${r.base} < 0) return;`);return`${t.join("\n")}
`}function eW(e){return`${e.type}(${(0,w.componentesEnTexto)(e.type,e.period)??e.period})`}function eK(e){let r=new Set,o=e=>{let o=e.seriesId&&"primary"!==e.seriesId?`${e.seriesId} \xb7 `:"",i=`${o}${"CUSTOM"===e.type?"CUSTOM":eW(e)}`;!Number.isInteger(e.barsAgo)||e.barsAgo<0?r.add(`${i}[${e.barsAgo}]`):(0,t.periodIsBarCount)(e.type)&&!(Number.isInteger(e.period)&&e.period>=1)&&r.add(i)};for(let r of(0,c.bloquesQueLee)(e))for(let e of r.conditions)o(e.left),(0,t.isUnaryOperator)(e.op)||"indicator"!==e.right.kind||o(e.right.ref);return 0===r.size?null:{reason:p.NUMEROS_IMPOSIBLES,detail:[...r].join(", ")}}function eX(e){try{return e()}catch(e){if(e instanceof ec)return er(e.message);throw e}}function ej(e){return"ATR"===e.mm.trailingStopMode&&e.mm.trailingStopAtrMultiplier>0}function eq(e){return"ATR"!==e.mm.trailingStopMode&&e.mm.trailingStopPips>0}function eV(e){return e.mm.breakEvenPips>0||ej(e)||eq(e)}function ez(e,t){return eN("One position at a time, as the backtest ran it: it opens a trade only when flat and never adds to one."+(e.risk.maxOpenPositions>1?` This strategy is set to allow ${e.risk.maxOpenPositions} at once, a setting the backtest never read: every result you saw was one position at a time.`:""),t,t,78).join("\n")}function eG(e){let t=e.entry;return t&&"MARKET"!==t.kind?{tipo:"STOP"===t.kind?"STOP":"LIMIT",distancia:t.offsetPips,caduca:Math.floor(Math.max(0,t.expiryBars))}:{tipo:"MARKET",distancia:0,caduca:0}}function eY(e){return"FIXED_LOT"===e.sizing?"FIXED_LOT":"RISK_PERCENT"===e.sizing?"RISK_PERCENT":"KELLY"}function eJ(e){let t=e?.maxLeverage;return"number"==typeof t&&Number.isFinite(t)&&t>0&&t<n.DEFAULT_LEVERAGE?t:n.DEFAULT_LEVERAGE}function eQ(e,t){let r=e?.unitsPerLot;return null!==t&&"number"==typeof r&&Number.isFinite(r)&&r>0?r:null}function eZ(e){return"mql4"===e?y.CONNECTOR_DIR_MT4:y.CONNECTOR_DIR}function e0(e){let t=e?.spreadPips;return"number"==typeof t&&Number.isFinite(t)&&t>=0?Math.round(1e8*t)/1e8:null}function e1(e){let t=e?.pipSize;return"number"==typeof t&&Number.isFinite(t)&&t>0?t:null}function e2(e){let t=String(e);return/e/i.test(t)?e.toFixed(15).replace(/\.?0+$/,""):t}function e3(){return`// A price on the broker's tick. Not the nearest one: the one on the far side
// from \`from\` (the market, or the entry). A level between two ticks is then
// reached by the bars exactly when the backtest, which does not round, has it
// reached; only the price, less than a tick away, can differ.
double BFX_Tick(double price, double from) {
  double onTick = NormalizeDouble(price, _Digits);
  if (price < from && onTick > price + _Point / 1000) onTick = NormalizeDouble(onTick - _Point, _Digits);
  if (price > from && onTick < price - _Point / 1000) onTick = NormalizeDouble(onTick + _Point, _Digits);
  return(onTick);
}`}function e6(e,t){return null!==t?`// The pip the backtest measured in (BacktestPipSize): every distance in pips —
// the stop, the target, the entry offset, break-even and the trailing stop —
// is that many of it, whatever digits this broker quotes the symbol with.
double PipSize() {
  return${"mql4"===e?"(BacktestPipSize)":" BacktestPipSize"};
}`:"mql4"===e?`double PipSize() {
  double point = MarketInfo(_Symbol, MODE_POINT);
  int digits = (int)MarketInfo(_Symbol, MODE_DIGITS);
  if (digits == 3 || digits == 5) return point * 10;
  return point;
}`:`double PipSize() {
  double point = SymbolInfoDouble(_Symbol, SYMBOL_POINT);
  int digits = (int)SymbolInfoInteger(_Symbol, SYMBOL_DIGITS);
  if (digits == 3 || digits == 5) return point * 10;
  return point;
}`}function e4(e){return e5(e)||(0,t.llevaCorteDeCuenta)(e.mm)}function e5(e){return e.mm.maxDailyLossPct>0||e.mm.maxTradesPerDay>0}function e9(e){return null!=e&&Number.isInteger(e)&&e>=0&&e<=23?e:null}function e8(e){let t=e.mm.maxBarsInTrade??0,r=e.mm.maxMinutesInTrade??0,o=e9(e.mm.closeAtHourUtc),i=e9(e.mm.closeOnFridayHourUtc);return t>0||r>0||null!==o||null!==i?{velas:t>0?t:0,minutos:r>0?r:0,hora:o,viernes:i}:null}function e7(e){let t=e9(e.mm.tradeFromHourUtc),r=e9(e.mm.tradeToHourUtc);return null===t||null===r||t===r?null:{desde:t,hasta:r}}function te(e,r){let{largo:o,corto:i}=(0,c.nivelesDeEntrada)(e),a=e=>{if(!e)return null;let t=em({id:"nivel",left:e,op:"GREATER_THAN",right:{kind:"constant",value:0}},r),o=eO(e,r);return 0===t.length?o:`((${t.join(" && ")}) ? ${o} : 0.0)`};return{largo:a(o),corto:a(i),atr:a((0,t.atrDelStop)(e.risk)??void 0)}}function tt(e){return"PIPS"===(0,t.modoDelStop)(e.risk)?{sl:"StopLossPips",tp:"TakeProfitPips",enPips:!0}:{sl:"g_bfxSl",tp:"g_bfxTp",enPips:!1}}function tr(e,r){let o=e.risk,i=(0,t.modoDelStop)(o);if("PIPS"===i)return`${r} double  StopLossPips    = ${o.stopLossPips};
${r} double  TakeProfitPips  = ${o.takeProfitPips};`;let a="ATR"===i?"Atr":"Pct",s="ATR"===i?`times the ATR(${Math.max(1,Math.floor(o.stopAtrPeriod??14))}) of the signal bar`:"percent of the entry price";return`${r} double  StopLoss${a}     = ${e2(o.stopLossFactor??0)};   // ${s}
${r} double  TakeProfit${a}   = ${e2(o.takeProfitFactor??0)};   // ${s}`}function to(e,r,o,i,a,s=null,l={largo:null,corto:null},d=null,c=null){var u,f;let p,b,m,g,y,_,w,k,S="mql4"===r,T=e.mm,$=eG(e),E="MARKET"!==$.tipo,v=e8(e),x=eY(e),I="ATR"===T.trailingStopMode||T.trailingStopPips>0||T.breakEvenPips>0||T.maxDailyLossPct>0||T.maxTradesPerDay>0||(0,t.llevaCorteDeCuenta)(T),O=e4(e),P=(0,t.llevaCorteDeCuenta)(T),A=S?"extern":"input ",B=e7(e),L=e$(e),N=!!v&&(null!==v.hora||null!==v.viernes)||O||a||null!==B||L,M=O&&!v?`${A} int     ServerUtcOffsetHours  = 0;    // your server's clock minus UTC, in hours: see the header
`:"",D=!a||v||O?"":`
//--- The previous day's levels count UTC days, as the backtest did: see the header.
${A} int     ServerUtcOffsetHours  = 0;    // your server's clock minus UTC, in hours: see the header
`,C=(I?`
//--- Break-even, trailing stop and daily limits: the numbers the backtest ran
//--- with. Change one and you are trading a strategy nobody measured.
//--- Trailing stop mode: ${"ATR"===T.trailingStopMode?"ATR (distance = ATR x multiplier)":"fixed pips"}, fixed when this file was written.
${A} double  TrailingStopPips      = ${T.trailingStopPips};    // fixed-pips mode: 0 = off
${A} int     TrailingStopAtrPeriod = ${T.trailingStopAtrPeriod};    // ATR mode: ATR period
${A} double  TrailingStopAtrMult   = ${T.trailingStopAtrMultiplier};   // ATR mode: distance = ATR x this; 0 = off
${A} double  BreakEvenPips         = ${T.breakEvenPips};    // 0 = off
${A} double  MaxDailyLossPct       = ${T.maxDailyLossPct};    // no new trades after losing this much today; 0 = off
${A} int     MaxTradesPerDay       = ${T.maxTradesPerDay};    // 0 = unlimited
${P?`//--- The account cut-off: once it trips, nothing new until you reset it. See the header.
${A} double  KillMaxDrawdownPct       = ${T.killMaxDrawdownPct??0};    // the balance's fall from its peak, %, that trips it; 0 = off
${A} int     KillMaxConsecutiveLosses = ${T.killMaxConsecutiveLosses??0};    // losing trades in a row that trip it; 0 = off
${A} double  KillMaxWeeklyLossPct     = ${T.killMaxWeeklyLossPct??0};    // this UTC week's loss, % of its opening balance, that trips it; 0 = off
${A} bool    KillSwitchReset          = false;    // true: forget a tripped cut-off when the robot starts, then set it back
`:""}${M}`:"")+(E?`
//--- Entry: a ${$.tipo} order EntryOffsetPips from the close of the signal bar,
//--- alive for the next bar and EntryExpiryBars more. The numbers the backtest
//--- ran with: see the header.
${A} double  EntryOffsetPips       = ${$.distancia};
${A} int     EntryExpiryBars       = ${$.caduca};${null===c?"":`
${A} double  BacktestSpreadPips    = ${e2(c)};    // the spread the backtest charged: a buy order rests this far above its level`}
`:"")+(v?`
//--- Time exits: the numbers the backtest ran with. See the header.
${A} double  MaxBarsInTrade        = ${v.velas};    // close after this many bars; 0 = off
${A} double  MaxMinutesInTrade     = ${v.minutos};    // close after this many minutes; 0 = off
${A} int     CloseAtHourUtc        = ${v.hora??-1};    // close before this hour, UTC, at the first tick of the bar that reaches it; -1 = off${null!==v.viernes?`
${A} int     CloseOnFridayHourUtc  = ${v.viernes};    // close on Friday before this hour, UTC (or at the first weekend bar), and open nothing until Monday; -1 = off`:""}
${A} int     ServerUtcOffsetHours  = 0;    // your server's clock minus UTC, in hours: see the header
`:"")+D+(B?`
//--- Trading hours: new trades only on the signal of a bar opening in [from, to), UTC. See the header.
${A} int     TradeFromHourUtc      = ${B.desde};
${A} int     TradeToHourUtc        = ${B.hasta};
${!v&&!O&&!a?`${A} int     ServerUtcOffsetHours  = 0;    // your server's clock minus UTC, in hours: see the header
`:""}`:"")+(!L||v||O||a||B?"":`
//--- The rules read the hour and the day of a bar on the backtest's clock: see the header.
${A} int     ServerUtcOffsetHours  = 0;    // your server's clock minus UTC, in hours: see the header
`),R=`${"FIXED_LOT"===x?`${A} double  LotSize          = ${e.lotSize};    // the fixed lot the backtest traded`:`${A} double  RiskPerTradePct  = ${e.risk.riskPerTradePct};    // % of the equity a full stop loss costs${"KELLY"===x?", until Kelly has 20 trades":""}`}
${A} double  BacktestLeverage = ${o};    // the backtest never sized a trade above what 1:${o} could margin${null===i?"":`
${A} double  BacktestPipSize  = ${e2(i)};    // one pip of the instrument that was measured, in price: see the header`}${null===d?"":`
${A} double  BacktestContractSize = ${e2(d)};    // the units in one lot of the instrument that was measured: sizes are put in this broker's lots`}
//--- Where the warnings go besides this terminal: see BFX_Avisa.
${A} bool    NotifyPhone      = true;    // also to your phone: MetaQuotes ID under Tools > Options > Notifications
${A} bool    NotifyEmail      = true;    // also by e-mail: Tools > Options > Email`,F=eV(e),U=[F?`${S?"int   ":"ulong "}   g_bfxTicket    = ${S?"-1":"0"};      // the trade the two below belong to
double   g_bfxBest      = 0;       // its best price since entry, over the bars that have closed
bool     g_bfxBreakEven = false;   // break-even has fired for it
double   g_bfxStopVigilado = 0;    // its stop, when the broker will not hold it that near the price: see WatchStop
`:"",E?`${S?"int     ":"ulong   "} g_bfxPendiente     = 0;   // the entry order resting at the broker, until it fills or goes
datetime g_bfxPendienteDesde = 0;   // when it was placed: its expiry counts bars from there
double   g_bfxPendientePrecio = 0;  // its price at the broker: a fill there keeps the stop and target it went with
double   g_bfxVigilado      = 0;   // a level the robot watches itself, when the broker will not hold the order
int      g_bfxVigiladoLado  = 0;   // +1 buy, -1 sell, 0 none
double   g_bfxVigiladoLotes = 0;
datetime g_bfxVigiladoDesde = 0;   // when it was set: its expiry counts bars from there
`:"","KELLY"===x?`datetime g_bfxRunStart = 0;    // Kelly counts this robot's trades from here, as the backtest from its first bar
double   g_bfxWins     = 0;
double   g_bfxLosses   = 0;
double   g_bfxSumWin   = 0;
double   g_bfxSumLoss  = 0;
`:"",`${S?"int     ":"ulong   "} g_bfxPosicion      = 0;       // this robot's trade open when it last looked (BFX_Seen)
bool     g_bfxCerradaEnVela = false;   // the broker closed it at this bar's opening: see BFX_OpeningOfBar
${O?"double   g_bfxPnlEnVela     = 0;       // and what that left in the account\n":""}`,P?`double   g_killPeak      = 0;       // the highest balance seen when deciding: see BFX_KillSwitch
int      g_killWeek      = -1;      // the UTC week being counted
double   g_killWeekStart = 0;       // the balance it opened with
bool     g_killHalted    = false;   // the cut-off has tripped: nothing new until someone resets it
`:"",eI(e)?"bool     g_bfxSinValor      = false;   // a division in the condition being read had no value: see BFX_Div\n":"",N?"int      g_husoAvisado      = -999;    // the server offset last checked: see BFX_CompruebaHuso\n":""].join(""),H=["  // The instrument first: a different contract is a different bet (see the header).\n  if (!BFX_InstrumentoCuadra()) return(INIT_FAILED);","KELLY"===x?`  // The Kelly statistics start from zero here, as the backtest's did at its first bar.
  g_bfxRunStart = TimeCurrent();`:"",E&&!S?`  // Pending orders and market orders filled the way this symbol allows.
  trade.SetTypeFillingBySymbol(_Symbol);`:"",E?`  // An entry order this robot left at the broker before a restart is still its
  // one position: it is recognised when it fills, and expires like any other.
${S?`  for (int i = OrdersTotal() - 1; i >= 0; i--) {
    if (!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
    if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
    if (OrderType() == OP_BUY || OrderType() == OP_SELL) continue;
    g_bfxPendiente = OrderTicket();
    g_bfxPendienteDesde = OrderOpenTime();
    g_bfxPendientePrecio = OrderOpenPrice();
  }`:`  for (int i = OrdersTotal() - 1; i >= 0; i--) {
    ulong ticket = OrderGetTicket(i);
    if (ticket == 0) continue;
    if (OrderGetString(ORDER_SYMBOL) != _Symbol || OrderGetInteger(ORDER_MAGIC) != MagicNumber) continue;
    g_bfxPendiente = ticket;
    g_bfxPendienteDesde = (datetime)OrderGetInteger(ORDER_TIME_SETUP);
    g_bfxPendientePrecio = OrderGetDouble(ORDER_PRICE_OPEN);
  }`}`:"","  // The trade open now, if any: see BFX_OpeningOfBar.\n  BFX_Seen();"].filter(Boolean).map(e=>`${e}
`).join(""),W=E||F?`  if (currBarTime == g_lastBarTime) {
    g_bfxVela = currBarTime;   // what is sent now belongs to this bar (see the journal)
    // Between two closes: ${E?`the entry order filling, or the level the robot watches being reached${F?";\n    // and the stop the robot watches, if the broker would not hold it":""}`:"the stop the robot watches, if the broker would not hold it"}.
${E?"    PendingEntryOnTick();\n":""}${F?"    WatchStop();\n":""}    return;
  }`:"  if (currBarTime == g_lastBarTime) return;",K=E?`
  g_bfxVela = currBarTime;   // what is sent now belongs to this bar (see the journal)
  // Only now, with the bar before settled and this bar's day started, what
  // this bar has already done: an order that filled at its opening counts in
  // this bar's day, and was never seen by the bar before, as in the backtest.
  PendingEntryOnTick();
`:"",X=O?"BFX_CountTrade()":"g_tradesToday++",j=tt(e),q=e=>j.enPips?`if (OpenTrade(${e}, BFX_BrokerLots(BFX_Lots(iClose(_Symbol, _Period, 1))))) ${X};`:`if (BFX_Distancias(iClose(_Symbol, _Period, 1)) && OpenTrade(${e}, BFX_BrokerLots(BFX_Lots(iClose(_Symbol, _Period, 1))))) ${X};`,V=O?`  BFX_StartDay(currBarTime);${P?"\n  BFX_StartWeek(currBarTime);":""}`:S?`  int today = TimeDay(currBarTime);
  if (today != g_dayStart) {
    g_dayStart = today;
    g_dayStartBalance = AccountBalance();
    g_tradesToday = 0;
  }`:`  MqlDateTime dt;
  TimeToStruct(currBarTime, dt);
  if (dt.day != g_currentDay) {
    g_currentDay = dt.day;
    g_dayStartBalance = AccountInfoDouble(ACCOUNT_BALANCE);
    g_tradesToday = 0;
  }`,z=E?`  // An entry order still waiting at this close is the one position: no new
  // signal is read until it has filled or gone, as in the backtest.
  bool waiting = ExpirePendingEntry();
  // What stops a new entry, if anything (see the journal): W an order waiting,
  // P a trade open at this close, D the day's limits.
  string bfxPuerta = "-";
  if (waiting) bfxPuerta = "W";
  else if (CountPositions() > 0 || g_bfxCerradaEnVela) bfxPuerta = "P";
  else if (!DayAllowsNewTrades()) bfxPuerta = "D";
  if (bfxPuerta == "-") {
    if (largo) PlaceEntry(1);
    else if (corto) PlaceEntry(-1);
  }`:`  // What stops a new entry, if anything (see the journal): P a trade open at
  // this close, D the day's limits.
  string bfxPuerta = "-";
  if (CountPositions() > 0 || g_bfxCerradaEnVela) bfxPuerta = "P";
  else if (!DayAllowsNewTrades()) bfxPuerta = "D";
  if (bfxPuerta == "-") {
    if (largo) {
      ${q(S?"OP_BUY":"ORDER_TYPE_BUY")}
    } else if (corto) {
      ${q(S?"OP_SELL":"ORDER_TYPE_SELL")}
    }
  }`,G=v||E?eN(`What the backtest does at the close of each bar, in its order. The stop and the target have had the whole bar at the broker. Then the exit rule;${v?" then the time exits;":""} then break-even and the trailing stop on what is still open; then, flat — also when the exit rule has just closed the trade — ${E?"a new entry order, unless one is still waiting":"a new one"}, long first.`,"  // ","  // ",80).join("\n"):`  // What the backtest does at the close of each bar, in its order. The stop and
  // the target have had the whole bar at the broker. Then the exit rule; then
  // break-even and the trailing stop on what is still open; then, flat — also
  // when the exit rule has just closed the trade — a new one, long first.`,Y=O?`  // After a restart or a gap, the day kept may not be that of the bar being
  // decided: it starts here, before anything of that bar is settled, as in
  // the backtest. Otherwise it already is, and this does nothing.
  BFX_StartDay(iTime(_Symbol, _Period, 1));
`:"",J=`
  // What is sent from here on belongs to the bar just decided (see the journal).
  g_bfxVela = iTime(_Symbol, _Period, 1);
  // What the broker did at this bar's opening, before this robot saw it: see BFX_OpeningOfBar.
  BFX_OpeningOfBar(salir);
${Y}${E?`  // An entry order that filled in a bar this robot did not see — the terminal
  // was off — is taken up first: the backtest had it open at that bar's close.
  CheckEntryFill(iTime(_Symbol, _Period, 0));
`:""}${G}
  if (salir) CloseAllPositions("${h.PARA_QUE.salida}");
${v?"  CloseOnTime();\n":""}  ManageOpenPositions();
${z}
  // The bar, to the journal: what the rules said, and what stopped an entry.
  BFX_DiarioVela(salir, largo, corto, bfxPuerta);

  // The day of the bar now forming starts here, after the bar before it has
  // been settled: the backtest counts a day's trades and losses from its first
  // bar. ${O?"(A UTC day, as the backtest's: the server's clock minus\n  // ServerUtcOffsetHours. See the header.)":"(By the broker's clock, which may not be UTC as the backtest's is.)"}
${V}

  // The trade open at this close, to see next time what the broker did at the opening.
  BFX_Seen();
  // Kept for a restart: see BFX_Recover.
  BFX_Save();
`,Q=S?"AccountBalance()":"AccountInfoDouble(ACCOUNT_BALANCE)",Z=I?`${P?"  // The account cut-off first: once it trips, nothing else matters.\n  if (BFX_KillSwitch()) return(false);\n":""}  if (MaxTradesPerDay > 0 && g_tradesToday >= MaxTradesPerDay) return(false);
  if (MaxDailyLossPct > 0 && g_dayStartBalance > 0
      && (g_dayStartBalance - ${O?`(${Q} - g_bfxPnlEnVela)`:Q}) / g_dayStartBalance * 100.0 >= MaxDailyLossPct) return(false);
  return(true);`:"  return(true);",ee=(B?`  // The trading hours, on the UTC clock of the signal bar.
  datetime senal = iTime(_Symbol, _Period, 1) - ServerUtcOffsetHours * 3600;
${S?"  int hora = TimeHour(senal);":`  MqlDateTime reloj;
  TimeToStruct(senal, reloj);
  int hora = reloj.hour;`}
  if (TradeFromHourUtc >= 0 && TradeToHourUtc >= 0 && TradeFromHourUtc != TradeToHourUtc
      && !(TradeFromHourUtc < TradeToHourUtc
           ? (hora >= TradeFromHourUtc && hora < TradeToHourUtc)
           : (hora >= TradeFromHourUtc || hora < TradeToHourUtc))) return(false);
`:"")+(v?`  // Nothing new in the closing window: the bar now forming reaches the closing hour${null!==v.viernes?"\n  // or the Friday close":""} (see BFX_InClosingWindow).
  if (BFX_InClosingWindow()) return(false);
`:""),et=`//+------------------------------------------------------------------+
//| The day's limits stop new trades, and only new trades: an open    |
//| one is still managed, and still closed by its rule, as in the     |
//| backtest.                                                         |
//+------------------------------------------------------------------+
${E?"// They are asked when the signal comes, and an entry order counts as the\n// day's trade when it fills: both as in the backtest.\n":""}bool DayAllowsNewTrades() {
${ee}${Z}
}`,er=S?"OrderTicket()":"ticket",eo=S?`    if (!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
    if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
    if (OrderType() != OP_BUY && OrderType() != OP_SELL) continue;
    int    sign  = (OrderType() == OP_BUY) ? 1 : -1;
    double entry = OrderOpenPrice();
    double stop  = OrderStopLoss();`:`    ulong ticket = PositionGetTicket(i);
    if (ticket == 0) continue;
    if (PositionGetString(POSITION_SYMBOL) != _Symbol) continue;
    if (PositionGetInteger(POSITION_MAGIC) != MagicNumber) continue;
    int    sign  = (PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY) ? 1 : -1;
    double entry = PositionGetDouble(POSITION_PRICE_OPEN);
    double stop  = PositionGetDouble(POSITION_SL);`,ei=T.breakEvenPips>0?`
    // Break-even: once, when the best price is BreakEvenPips past the entry.
    // The stop goes to the entry itself, as in the backtest.
    if (BreakEvenPips > 0 && !g_bfxBreakEven && (g_bfxBest - entry) * sign / pip >= BreakEvenPips) {
      stop = entry;
      g_bfxBreakEven = true;
    }`:"",ea=S?`    double atr = iATR(_Symbol, _Period, TrailingStopAtrPeriod, 1);
    if (atr > 0 && TrailingStopAtrMult > 0) {`:`    double atrBuf[1];
    if (CopyBuffer(g_trailingAtrHandle, 0, 1, 1, atrBuf) == 1 && atrBuf[0] != EMPTY_VALUE && atrBuf[0] > 0 && TrailingStopAtrMult > 0) {
      double atr = atrBuf[0];`,es=ej(e)?`
    // Trailing stop: ATR x TrailingStopAtrMult behind the best price, with the
    // ATR of the bar that has just closed (none while it has too few bars). From
    // the first bar, before break-even and after it, only ever forward.
${ea}
      double trailed = g_bfxBest - atr * TrailingStopAtrMult * sign;
      if (stop == 0 || (trailed - stop) * sign > 0) stop = trailed;
    }`:eq(e)?`
    // Trailing stop: TrailingStopPips behind the best price. From the first bar,
    // before break-even and after it, and only ever forward.
    if (TrailingStopPips > 0) {
      double trailed = g_bfxBest - TrailingStopPips * pip * sign;
      if (stop == 0 || (trailed - stop) * sign > 0) stop = trailed;
    }`:"",en=S?"(Ask - Bid)":"(SymbolInfoDouble(_Symbol, SYMBOL_ASK) - SymbolInfoDouble(_Symbol, SYMBOL_BID))",el=S?"OrderOpenTime()":"(datetime)PositionGetInteger(POSITION_TIME)",ed=F?`//+------------------------------------------------------------------+
//| Break-even and trailing stop, as the backtest runs them           |
//+------------------------------------------------------------------+
// Both are measured from the best price the trade has reached since entry —
// the highest high of the bars since then for a buy, the lowest low plus the
// spread for a sell, which closes at the ask — and move the stop once per bar,
// at its close. Never from where the price happens to be at this tick.
void ManageOpenPositions() {
  double pip = PipSize();
  for (int i = ${S?"OrdersTotal()":"PositionsTotal()"} - 1; i >= 0; i--) {
${eo}${E?`
    // Filled in the bar now forming, at its opening: the backtest first moves
    // its stop at this bar's close, from the entry and this bar's extremes.
    if (${el} >= iTime(_Symbol, _Period, 0)) continue;`:""}
    if (${er} != g_bfxTicket) {
      // A trade not managed yet starts from its entry, as in the backtest. One
      // found open after a restart has had bars this robot did not watch: its
      // best price comes from them too, from the bar it opened in to the one
      // before the bar that has just closed. A trade opened in that bar has none.${T.breakEvenPips>0?`
      // Break-even has fired if that best price reached its distance at the
      // close of one of those bars.`:""}
      g_bfxTicket    = ${er};
      g_bfxBest      = entry;
      g_bfxBreakEven = false;
      g_bfxStopVigilado = 0;
      for (int b = iBarShift(_Symbol, _Period, ${el}); b >= 2; b--) {
        double seen = (sign > 0) ? iHigh(_Symbol, _Period, b) : iLow(_Symbol, _Period, b) + ${en};
        if ((seen - g_bfxBest) * sign > 0) g_bfxBest = seen;${T.breakEvenPips>0?`
        if (BreakEvenPips > 0 && (g_bfxBest - entry) * sign / pip >= BreakEvenPips) g_bfxBreakEven = true;`:""}
      }
    }
    // The stop in play is the one the robot watches, if the broker would not hold it.
    if (g_bfxStopVigilado != 0) stop = g_bfxStopVigilado;
    // The bar that has just closed is the only new price the backtest saw. A
    // sell closes at the ask and the bars are bid, so its best price is the low
    // plus the spread: where the backtest has it, since it books a sell a spread
    // below the bid and reads the bars on the bid.
    double extreme = (sign > 0) ? iHigh(_Symbol, _Period, 1) : iLow(_Symbol, _Period, 1) + ${en};
    if ((extreme - g_bfxBest) * sign > 0) g_bfxBest = extreme;${ei}${es}
    MoveStop(${S?"":"ticket, "}stop, sign);
  }
}

//+------------------------------------------------------------------+
//| Puts the stop where the backtest has it                           |
//+------------------------------------------------------------------+
// If the price is already past that level — the bar closed further from its
// best than the trailing distance, and the new bar opened there too — no broker
// takes the stop (error 130), and the robot closes now, at the market. The
// backtest makes the same decision with the next bar's opening price, and
// closes there.
void MoveStop(${S?"":"ulong ticket, "}double stop, int sign) {
  double market = (sign > 0) ? ${S?"Bid : Ask":"SymbolInfoDouble(_Symbol, SYMBOL_BID) : SymbolInfoDouble(_Symbol, SYMBOL_ASK)"};
  double wanted = BFX_Tick(stop, market);
  g_bfxStopVigilado = 0;
  if (wanted == ${S?"OrderStopLoss()":"PositionGetDouble(POSITION_SL)"}) return;
  if ((market - wanted) * sign <= 0) {
    if (!${S?`BFX_Close("${h.PARA_QUE.stopAlcanzado}")`:`BFX_Close("${h.PARA_QUE.stopAlcanzado}", ticket)`}) Print("BotFactoryFX: could not close at the stop: ", ${S?"g_bfxError":"trade.ResultRetcode()"});
    return;
  }
  // Nearer the price than this broker lets a stop be (its stop level) — or with
  // the target that near, which a broker checks too —: it would refuse it. The
  // robot watches it itself, on every tick (WatchStop), and hands it to the
  // broker as soon as the price allows. The same if the broker refuses it anyway.
  if (!BFX_StopFits(wanted, ${S?"OrderTakeProfit()":"PositionGetDouble(POSITION_TP)"}, sign, market)) {
    g_bfxStopVigilado = wanted;
    return;
  }
  if (!${S?`BFX_Modify("${h.PARA_QUE.stop}", wanted, OrderTakeProfit())`:`BFX_Modify("${h.PARA_QUE.stop}", ticket, wanted, PositionGetDouble(POSITION_TP))`}) {
    Print("BotFactoryFX: could not move the stop to ", wanted, ", so the robot watches it: ", ${S?"g_bfxError":"trade.ResultRetcode()"});
    g_bfxStopVigilado = wanted;
  }
}

// Whether the broker holds this stop, with this target, at this price: both at
// least its stop level away. Half a point less, so rounding does not decide it.
bool BFX_StopFits(double stop, double target, int sign, double market) {
  double level = ${S?"MarketInfo(_Symbol, MODE_STOPLEVEL) * _Point":"SymbolInfoInteger(_Symbol, SYMBOL_TRADE_STOPS_LEVEL) * _Point"} - _Point / 2;
  if ((market - stop) * sign < level) return(false);
  if (target != 0 && (target - market) * sign < level) return(false);
  return(true);
}

// On every tick: the stop the robot watches because the broker would not hold
// it that near the price. Reached, the trade goes at the market, where the
// backtest has its stop hit; far enough, it goes to the broker.
void WatchStop() {
  if (g_bfxStopVigilado == 0) return;
${S?`  if (!OrderSelect(g_bfxTicket, SELECT_BY_TICKET) || OrderCloseTime() != 0) { g_bfxStopVigilado = 0; return; }
  int sign = (OrderType() == OP_BUY) ? 1 : -1;
  double market = (sign > 0) ? Bid : Ask;`:`  if (!PositionSelectByTicket(g_bfxTicket)) { g_bfxStopVigilado = 0; return; }
  int sign = (PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY) ? 1 : -1;
  double market = (sign > 0) ? SymbolInfoDouble(_Symbol, SYMBOL_BID) : SymbolInfoDouble(_Symbol, SYMBOL_ASK);`}
  if ((market - g_bfxStopVigilado) * sign <= 0) {
    g_bfxStopVigilado = 0;
    if (!${S?`BFX_Close("${h.PARA_QUE.stopAlcanzado}")`:`BFX_Close("${h.PARA_QUE.stopAlcanzado}", g_bfxTicket)`}) Print("BotFactoryFX: could not close at the stop: ", ${S?"g_bfxError":"trade.ResultRetcode()"});
    return;
  }
  if (BFX_StopFits(g_bfxStopVigilado, ${S?"OrderTakeProfit()":"PositionGetDouble(POSITION_TP)"}, sign, market)
      && ${S?`BFX_Modify("${h.PARA_QUE.stop}", g_bfxStopVigilado, OrderTakeProfit())`:`BFX_Modify("${h.PARA_QUE.stop}", g_bfxTicket, g_bfxStopVigilado, PositionGetDouble(POSITION_TP))`})
    g_bfxStopVigilado = 0;
}`:`//+------------------------------------------------------------------+
//| No break-even and no trailing stop: the stop stays where it was   |
//| placed, as in the backtest                                        |
//+------------------------------------------------------------------+
void ManageOpenPositions() {
}`,eh=S?`// At the market, of the size the backtest computed (see BFX_Lots), with the
// stop and the target measured from the price it opens at.
// A requote, or a price that moved while the order travelled, is tried again,
// up to three times, with the stop and the target measured from the new price.
bool OpenTrade(int type, double lots) {
  if (lots <= 0) return(false);
  double pip = PipSize();
  for (int attempt = 1; attempt <= 3; attempt++) {
    RefreshRates();
    double price = (type == OP_BUY) ? Ask : Bid;
    double sl = BFX_Tick((type == OP_BUY) ? price - ${j.sl} * pip : price + ${j.sl} * pip, price);
    double tp = BFX_Tick((type == OP_BUY) ? price + ${j.tp} * pip : price - ${j.tp} * pip, price);
    int ticket = BFX_Send("${h.PARA_QUE.entrada}", type, lots, price, 5, sl, tp);
    if (ticket >= 0) return(true);
    int error = g_bfxError;
    bool again = error == ERR_REQUOTE || error == ERR_PRICE_CHANGED || error == ERR_OFF_QUOTES;
    if (!again || attempt == 3) {
      BFX_AvisaDeLaOrden("the broker answered error " + IntegerToString(error));
      return(false);
    }
    Sleep(200 * attempt);
  }
  return(false);
}

void CloseAllPositions(string que) {
  for (int i = OrdersTotal() - 1; i >= 0; i--) {
    if (!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
    if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
    if (OrderType() != OP_BUY && OrderType() != OP_SELL) continue;${E?`
    // Filled in the bar now forming: the backtest's exit rule never saw it.
    if (OrderOpenTime() >= iTime(_Symbol, _Period, 0)) continue;`:""}
    if (!BFX_Close(que)) Print("OrderClose failed (", que, "): ", g_bfxError);
  }
}

int CountPositions() {
  int count = 0;
  for (int i = 0; i < OrdersTotal(); i++) {
    if (!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
    if (OrderSymbol() == _Symbol && OrderMagicNumber() == MagicNumber
        && (OrderType() == OP_BUY || OrderType() == OP_SELL)) count++;
  }
  return count;
}`:`// At the market, of the size the backtest computed (see BFX_Lots), with the
// stop and the target measured from the price it opens at.
// A requote, or a price that moved while the order travelled, is tried again,
// up to three times, with the stop and the target measured from the new price.
bool OpenTrade(ENUM_ORDER_TYPE type, double lots) {
  if (lots <= 0) return false;
  double pip = PipSize();
  for (int attempt = 1; attempt <= 3; attempt++) {
    double price = (type == ORDER_TYPE_BUY)
      ? SymbolInfoDouble(_Symbol, SYMBOL_ASK)
      : SymbolInfoDouble(_Symbol, SYMBOL_BID);
    double sl = BFX_Tick((type == ORDER_TYPE_BUY) ? price - ${j.sl} * pip : price + ${j.sl} * pip, price);
    double tp = BFX_Tick((type == ORDER_TYPE_BUY) ? price + ${j.tp} * pip : price - ${j.tp} * pip, price);
    if (BFX_Open(type, lots, price, sl, tp)) return true;
    int code = (int)trade.ResultRetcode();
    bool again = code == TRADE_RETCODE_REQUOTE || code == TRADE_RETCODE_PRICE_CHANGED || code == TRADE_RETCODE_PRICE_OFF;
    if (!again || attempt == 3) {
      BFX_AvisaDeLaOrden("the broker answered " + IntegerToString(code) + " (" + trade.ResultRetcodeDescription() + ")");
      return false;
    }
    Sleep(200 * attempt);
  }
  return false;
}

void CloseAllPositions(string que) {
  for (int i = PositionsTotal() - 1; i >= 0; i--) {
    ulong ticket = PositionGetTicket(i);
    if (ticket == 0) continue;
    if (PositionGetString(POSITION_SYMBOL) != _Symbol) continue;
    if (PositionGetInteger(POSITION_MAGIC) != MagicNumber) continue;${E?`
    // Filled in the bar now forming: the backtest's exit rule never saw it.
    if ((datetime)PositionGetInteger(POSITION_TIME) >= iTime(_Symbol, _Period, 0)) continue;`:""}
    if (!BFX_Close(que, ticket)) Print("PositionClose failed (", que, "): ", trade.ResultRetcode());
  }
}

int CountPositions() {
  int count = 0;
  for (int i = 0; i < PositionsTotal(); i++) {
    ulong ticket = PositionGetTicket(i);
    if (ticket == 0) continue;
    if (PositionGetString(POSITION_SYMBOL) != _Symbol) continue;
    if (PositionGetInteger(POSITION_MAGIC) != MagicNumber) continue;
    count++;
  }
  return count;
}`,ec=[et,(p="mql4"===r,b=e=>O?e:"",m=p?`  if (g_bfxPosicion <= 0 || !OrderSelect(g_bfxPosicion, SELECT_BY_TICKET)) return;
  datetime opening = iTime(_Symbol, _Period, 0);
  if (OrderCloseTime() == 0 || OrderCloseTime() < opening || OrderOpenTime() >= opening) return;
  g_bfxCerradaEnVela = true;${b(`
  g_bfxPnlEnVela = OrderProfit() + OrderSwap() + OrderCommission();`)}`:`  if (g_bfxPosicion == 0) return;
  for (int i = PositionsTotal() - 1; i >= 0; i--) {
    if (PositionGetTicket(i) == 0) continue;
    if (PositionGetInteger(POSITION_IDENTIFIER) == (long)g_bfxPosicion) return;   // still open
  }
  if (!HistorySelectByPosition((long)g_bfxPosicion)) return;
  datetime opening = iTime(_Symbol, _Period, 0);
  for (int i = HistoryDealsTotal() - 1; i >= 0; i--) {
    ulong deal = HistoryDealGetTicket(i);
    if (deal == 0 || HistoryDealGetInteger(deal, DEAL_ENTRY) != DEAL_ENTRY_OUT) continue;
    if ((datetime)HistoryDealGetInteger(deal, DEAL_TIME) < opening) continue;
    g_bfxCerradaEnVela = true;${b(`
    g_bfxPnlEnVela += HistoryDealGetDouble(deal, DEAL_PROFIT) + HistoryDealGetDouble(deal, DEAL_SWAP)
      + HistoryDealGetDouble(deal, DEAL_COMMISSION) + HistoryDealGetDouble(deal, DEAL_FEE);`)}
  }`,g=p?`  for (int i = OrdersTotal() - 1; i >= 0; i--) {
    if (!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
    if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
    if (OrderType() == OP_BUY || OrderType() == OP_SELL) g_bfxPosicion = OrderTicket();
  }`:`  for (int i = PositionsTotal() - 1; i >= 0; i--) {
    ulong ticket = PositionGetTicket(i);
    if (ticket == 0) continue;
    if (PositionGetString(POSITION_SYMBOL) != _Symbol) continue;
    if (PositionGetInteger(POSITION_MAGIC) != MagicNumber) continue;
    g_bfxPosicion = (ulong)PositionGetInteger(POSITION_IDENTIFIER);
  }`,`//+------------------------------------------------------------------+
//| What the broker did at the opening of this bar                    |
//+------------------------------------------------------------------+
// A stop or a target the opening price has already jumped past — after a
// weekend, after news — is filled by the broker at that first tick, before
// this robot sees it and before it decides the bar that has just closed. At
// that close the backtest still had the trade open: so that decision takes no
// new entry on it${O?", and its result belongs to the day of the new bar, where\n// the backtest settles that stop":""}. If the exit rule closes the trade at that
// close anyway, there is nothing to tell apart.
void BFX_OpeningOfBar(bool exitRule) {
  g_bfxCerradaEnVela = false;${b(`
  g_bfxPnlEnVela = 0;`)}
  if (exitRule) return;
${m}
}

// The trade this robot has open now, if any: it never has more than one.
void BFX_Seen() {
  g_bfxPosicion = 0;
${g}
}`),function(e,t,r,o=!1,i=!1){let a="mql4"===e,s=r?`
  if (GlobalVariableCheck(BFX_Kept("order"))) {
    g_bfxPendiente = (${a?"int":"ulong"})GlobalVariableGet(BFX_Kept("order"));
    g_bfxPendienteDesde = (datetime)GlobalVariableGet(BFX_Kept("order.since"));
    g_bfxPendientePrecio = GlobalVariableGet(BFX_Kept("order.price"));${o?`
    // The stop and the target it was measured with (BFX_Distancias).
    g_bfxSl = GlobalVariableGet(BFX_Kept("order.sl"));
    g_bfxTp = GlobalVariableGet(BFX_Kept("order.tp"));`:""}
  }`:"",n=r?`
  GlobalVariableSet(BFX_Kept("order"), g_bfxPendiente);
  GlobalVariableSet(BFX_Kept("order.since"), g_bfxPendienteDesde);
  GlobalVariableSet(BFX_Kept("order.price"), g_bfxPendientePrecio);${o?`
  GlobalVariableSet(BFX_Kept("order.sl"), g_bfxSl);
  GlobalVariableSet(BFX_Kept("order.tp"), g_bfxTp);`:""}`:"",l=a?"g_dayStart":"g_currentDay",d=a?"AccountBalance()":"AccountInfoDouble(ACCOUNT_BALANCE)",c=t?`
  // The day kept, whichever it was: deciding the next bar checks it is still
  // that bar's day (BFX_StartDay). None kept: no day yet, and the first bar
  // decided starts one.
  ${l} = 0;
  g_dayStartBalance = ${d};
  g_tradesToday = 0;
  if (GlobalVariableCheck(BFX_Kept("day"))) {
    ${l} = (int)GlobalVariableGet(BFX_Kept("day"));
    g_dayStartBalance = GlobalVariableGet(BFX_Kept("balance"));
    g_tradesToday = (int)GlobalVariableGet(BFX_Kept("trades"));
  }`:"",u=t?`
  GlobalVariableSet(BFX_Kept("day"), ${l});
  GlobalVariableSet(BFX_Kept("balance"), g_dayStartBalance);
  GlobalVariableSet(BFX_Kept("trades"), g_tradesToday);`:"",f=i?`
  if (GlobalVariableCheck(BFX_Kept("kill.peak"))) {
    g_killPeak = GlobalVariableGet(BFX_Kept("kill.peak"));
    g_killWeek = (int)GlobalVariableGet(BFX_Kept("kill.week"));
    g_killWeekStart = GlobalVariableGet(BFX_Kept("kill.weekstart"));
    g_killHalted = GlobalVariableGet(BFX_Kept("kill.halted")) > 0;
  }`:"",p=i?`
  GlobalVariableSet(BFX_Kept("kill.peak"), g_killPeak);
  GlobalVariableSet(BFX_Kept("kill.week"), g_killWeek);
  GlobalVariableSet(BFX_Kept("kill.weekstart"), g_killWeekStart);
  GlobalVariableSet(BFX_Kept("kill.halted"), g_killHalted ? 1 : 0);`:"",b=a?`// This robot's closed trades, newest first. MetaTrader 4 promises no order in
// its history, so each step looks for the newest one before the last found.
int BFX_LosingStreak() {
  int skip = g_bfxCerradaEnVela ? g_bfxPosicion : -1;   // the broker closed it at this bar's opening: next bar's
  int streak = 0;
  datetime before = 0;
  bool first = true;
  for (int guard = 0; guard < 100000; guard++) {
    int newest = -1;
    datetime newestTime = 0;
    double result = 0;
    for (int i = OrdersHistoryTotal() - 1; i >= 0; i--) {
      if (!OrderSelect(i, SELECT_BY_POS, MODE_HISTORY)) continue;
      if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
      if (OrderType() != OP_BUY && OrderType() != OP_SELL) continue;
      if (OrderTicket() == skip) continue;
      datetime closed = OrderCloseTime();
      if (!first && closed >= before) continue;
      if (newest >= 0 && closed <= newestTime) continue;
      newest = OrderTicket();
      newestTime = closed;
      result = OrderProfit() + OrderSwap() + OrderCommission();
    }
    if (newest < 0 || result >= 0) break;
    streak++;
    before = newestTime;
    first = false;
  }
  return(streak);
}`:`// This robot's closed trades, newest first, each with everything it cost —
// its entry's commission included.
int BFX_LosingStreak() {
  long skip = g_bfxCerradaEnVela ? (long)g_bfxPosicion : -1;   // the broker closed it at this bar's opening: next bar's
  if (!HistorySelect(0, TimeCurrent())) return(0);
  int total = HistoryDealsTotal();
  int streak = 0;
  for (int i = total - 1; i >= 0; i--) {
    ulong deal = HistoryDealGetTicket(i);
    if (deal == 0 || HistoryDealGetInteger(deal, DEAL_ENTRY) != DEAL_ENTRY_OUT) continue;
    if (HistoryDealGetInteger(deal, DEAL_MAGIC) != MagicNumber) continue;
    if (HistoryDealGetString(deal, DEAL_SYMBOL) != _Symbol) continue;
    long position = HistoryDealGetInteger(deal, DEAL_POSITION_ID);
    if (position == skip) continue;
    double result = 0;
    for (int j = 0; j < total; j++) {
      ulong d = HistoryDealGetTicket(j);
      if (d == 0 || HistoryDealGetInteger(d, DEAL_POSITION_ID) != position) continue;
      result += HistoryDealGetDouble(d, DEAL_PROFIT) + HistoryDealGetDouble(d, DEAL_SWAP)
        + HistoryDealGetDouble(d, DEAL_COMMISSION) + HistoryDealGetDouble(d, DEAL_FEE);
    }
    if (result >= 0) break;
    streak++;
  }
  return(streak);
}`,m=i?`

//+------------------------------------------------------------------+
//| The account cut-off                                              |
//+------------------------------------------------------------------+
// The UTC week of the bar that opens at barTime, if it is not the one being
// counted: from Monday 00:00 UTC, with the balance at the close of the bar
// before, as the backtest starts it at the week's first bar.
void BFX_StartWeek(datetime barTime) {
  int week = (int)MathFloor((BFX_UtcDay(barTime) + 3) / 7.0);
  if (week == g_killWeek) return;
  g_killWeek = week;
  g_killWeekStart = ${d} - g_bfxPnlEnVela;
}

${b}

// Asked when the robot is flat and a signal comes, as the backtest asks it: on
// the balance at the close of the bar just decided. Once it trips it stays
// tripped, here and after a restart, until KillSwitchReset.
bool BFX_KillSwitch() {
  if (g_killHalted) return(true);
  double balance = ${d} - g_bfxPnlEnVela;
  if (balance > g_killPeak) g_killPeak = balance;
  string why = "";
  if (KillMaxDrawdownPct > 0 && g_killPeak > 0 && (g_killPeak - balance) / g_killPeak * 100.0 >= KillMaxDrawdownPct)
    why = "the balance fell " + DoubleToString((g_killPeak - balance) / g_killPeak * 100.0, 2) + "% from its peak";
  else if (KillMaxConsecutiveLosses > 0 && BFX_LosingStreak() >= KillMaxConsecutiveLosses)
    why = IntegerToString(KillMaxConsecutiveLosses) + " losing trades in a row";
  else if (KillMaxWeeklyLossPct > 0 && g_killWeekStart > 0 && (g_killWeekStart - balance) / g_killWeekStart * 100.0 >= KillMaxWeeklyLossPct)
    why = "this week's loss reached " + DoubleToString((g_killWeekStart - balance) / g_killWeekStart * 100.0, 2) + "%";
  if (why == "") return(false);
  g_killHalted = true;
  BFX_Save();
  CloseAllPositions("${h.PARA_QUE.corte}");
  BFX_Avisa("Account cut-off on " + _Symbol + " (magic " + IntegerToString(MagicNumber) + "): " + why
        + ". This robot opens nothing more until you set KillSwitchReset to true and start it again.");
  return(true);
}`:"",g=t?`

// The UTC day a time of the server's clock falls in, counted from 1970: the
// backtest starts each day at midnight UTC.
int BFX_UtcDay(datetime t) {
  return (int)MathFloor((t - ServerUtcOffsetHours * 3600) / 86400.0);
}

// The day of the bar that opens at barTime, if it is not the day being
// counted: from the balance at the close of the bar before, with no trades
// yet. A stop the broker filled at this bar's opening is not in it: the
// backtest settles that stop inside this bar, so it is this day's loss.
void BFX_StartDay(datetime barTime) {
  int today = BFX_UtcDay(barTime);
  if (today == ${l}) return;
  ${l} = today;
  g_dayStartBalance = ${d} - g_bfxPnlEnVela;
  g_tradesToday = 0;
}

// One more trade today, kept at once: an order that fills between two bars
// counts too.
void BFX_CountTrade() {
  g_tradesToday++;
  BFX_Save();
}`:"";return`//+------------------------------------------------------------------+
//| What survives a restart                                          |
//+------------------------------------------------------------------+
${eN("The backtest never restarts; a terminal does. What this robot has already done is kept in the terminal's global variables (F3), named after the symbol, the chart period and MagicNumber: the last bar it decided on, so a restart in the middle of a bar does not decide that bar again"+(t?"; and the day it is counting, with its trades and its starting balance, so a restart during the day goes on counting that day":"")+(r?"; and the entry order it left at the broker, so one that fills while the terminal is off is recognised":"")+".","// ","// ",78).join("\n")}
string BFX_Kept(string what) {
  return "BFX." + _Symbol + "." + IntegerToString((int)_Period) + "." + IntegerToString((long)MagicNumber) + "." + what;
}

void BFX_Recover() {
  if (GlobalVariableCheck(BFX_Kept("bar"))) g_lastBarTime = (datetime)GlobalVariableGet(BFX_Kept("bar"));${c}${s}${f}
}

void BFX_Save() {
  GlobalVariableSet(BFX_Kept("bar"), g_lastBarTime);${u}${n}${p}
}${g}${m}`}(r,O,E,!j.enPips,P),ed,...v?[function(e,t,r=!1){let o="mql4"===t,i="MARKET"===e.tipo?"// A trade that entered at the market is counted from its signal bar, the one\n// before the bar it opened in, as the backtest counts it.":"// A trade is counted from the bar its order filled on, as the backtest counts it.",a="MARKET"===e.tipo?" + 1":"",s=`  datetime closed = iTime(_Symbol, _Period, 1);
  // The closing hour${r?" and the Friday close":""}: by the bar now forming (see BFX_InClosingWindow).
  bool byClock = BFX_InClosingWindow();`,n=o?`${s}
  for (int i = OrdersTotal() - 1; i >= 0; i--) {
    if (!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
    if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
    if (OrderType() != OP_BUY && OrderType() != OP_SELL) continue;
    int entryBar = iBarShift(_Symbol, _Period, OrderOpenTime())${a};`:`${s}
  for (int i = PositionsTotal() - 1; i >= 0; i--) {
    ulong ticket = PositionGetTicket(i);
    if (ticket == 0) continue;
    if (PositionGetString(POSITION_SYMBOL) != _Symbol) continue;
    if (PositionGetInteger(POSITION_MAGIC) != MagicNumber) continue;
    int entryBar = iBarShift(_Symbol, _Period, (datetime)PositionGetInteger(POSITION_TIME))${a};`,l=o?`    if (!BFX_Close("${h.PARA_QUE.tiempo}")) Print("BotFactoryFX: could not close on time: ", g_bfxError);`:`    if (!BFX_Close("${h.PARA_QUE.tiempo}", ticket)) Print("BotFactoryFX: could not close on time: ", trade.ResultRetcode());`,d=`//+------------------------------------------------------------------+
//| The closing window, before the gap: see the header               |
//+------------------------------------------------------------------+
// Read at the first tick of the bar now forming, on its own clock — UTC, the
// server's minus ServerUtcOffsetHours — and its length: no price it has not
// had yet. In the window nothing is open: what is open closes, nothing new
// opens and a waiting entry order goes. Any part of the bar between
// CloseAtHourUtc and the next hour puts it in${r?"; so does ending after\n// CloseOnFridayHourUtc on its week's Friday, which takes in the weekend":""}.
bool BFX_InClosingWindow() {
  double start = (double)iTime(_Symbol, _Period, 0) - ServerUtcOffsetHours * 3600.0;
  double length = PeriodSeconds(_Period);
  if (CloseAtHourUtc >= 0 && CloseAtHourUtc <= 23) {
    double inDay = start - MathFloor(start / 86400.0) * 86400.0;
    double from = CloseAtHourUtc * 3600.0;
    // That day's hour, or the next day's for a bar that runs past midnight.
    if ((inDay < from + 3600.0 && from < inDay + length) || from + 86400.0 < inDay + length) return(true);
  }${r?`
  if (CloseOnFridayHourUtc >= 0 && CloseOnFridayHourUtc <= 23) {
    // Seconds since Monday 00:00 UTC: 1 January 1970 was a Thursday.
    double inWeek = start + 3.0 * 86400.0 - MathFloor((start + 3.0 * 86400.0) / 604800.0) * 604800.0;
    if (inWeek + length > 4.0 * 86400.0 + CloseOnFridayHourUtc * 3600.0) return(true);
  }`:""}
  return(false);
}`;return`//+------------------------------------------------------------------+
//| Time exits, counted as the backtest counts them                   |
//+------------------------------------------------------------------+
// At the close of a bar, after the stop, the target and the exit rule: a
// trade the broker has already closed inside the bar is not rescued to close
// at the close. Bars are this chart's; minutes run from the open of the bar
// the trade is counted from to the open of the bar that has just closed. The
// closing hour${r?" and the Friday close go":" goes"} by the bar now forming: see BFX_InClosingWindow.
${i}
void CloseOnTime() {
${n}
    double bars = entryBar - 1;
    double minutes = (closed - iTime(_Symbol, _Period, entryBar)) / 60.0;
    bool byBars = MaxBarsInTrade > 0 && bars >= MaxBarsInTrade;
    bool byMinutes = MaxMinutesInTrade > 0 && minutes >= MaxMinutesInTrade;
    if (!byBars && !byMinutes && !byClock) continue;
${l}
  }
}

${d}`}($,r,null!==v.viernes)]:[],...j.enPips?[]:[function(e,r){let o=(0,t.modoDelStop)(e.risk);if("PIPS"===o)return"";let i="ATR"===o?`  g_faltaDato = false;
  double unidad = ${r.atr??"0.0"};
  if (g_faltaDato || !(unidad > 0)) return(false);  // no ATR yet: the backtest does not enter either`:`  double unidad = price / 100.0;
  if (!(unidad > 0)) return(false);`,a="ATR"===o?"Atr":"Pct",s="ATR"===o?`StopLossAtr and TakeProfitAtr times the ATR(${Math.max(1,Math.floor(e.risk.stopAtrPeriod??14))}) of the bar that has just closed`:"StopLossPct and TakeProfitPct percent of the entry price: the close, or the order's price";return`// The stop and the target of this entry, in pips, as the backtest measures
// them when it decides it: ${s}. Fixed for the trade from then on.
double g_bfxSl = 0.0;
double g_bfxTp = 0.0;
bool BFX_Distancias(double price) {
  double pip = PipSize();
${i}
  g_bfxSl = unidad * StopLoss${a} / pip;
  g_bfxTp = unidad * TakeProfit${a} / pip;
  return(true);
}`}(e,l)],...E?[function(e,t,r,o,i={largo:null,corto:null},a={sl:"StopLossPips",tp:"TakeProfitPips",enPips:!0},s=null,n=!1){let l="mql4"===t,d="STOP"===e.tipo,c=d?"+":"-",u=e=>d?`(market - ${e}) * side >= 0`:`(market - ${e}) * side <= 0`,f=d?"STOP":"LIMIT",p=l?"Bid":"SymbolInfoDouble(_Symbol, SYMBOL_BID)",b=l?"Ask":"SymbolInfoDouble(_Symbol, SYMBOL_ASK)",m=l?"OP_BUY":"ORDER_TYPE_BUY",g=l?"OP_SELL":"ORDER_TYPE_SELL",y=l?`  int ticket = BFX_Send("${h.PARA_QUE.orden}", (side > 0) ? OP_BUY${f} : OP_SELL${f}, lots, price, 0, sl, tp);
  if (ticket < 0) {
    Print("BotFactoryFX: the broker refused the entry order at ", price, " (error ", g_bfxError, "). The robot watches the level itself.");
    WatchLevel(side, price, lots);
    return;
  }
  g_bfxPendiente = ticket;
  g_bfxPendienteDesde = TimeCurrent();
  g_bfxPendientePrecio = price;`:`  ENUM_ORDER_TYPE type = (side > 0) ? ORDER_TYPE_BUY_${f} : ORDER_TYPE_SELL_${f};
  if (!BFX_Place(type, lots, price, sl, tp)) {
    Print("BotFactoryFX: the broker refused the entry order at ", price, " (retcode ", trade.ResultRetcode(), "). The robot watches the level itself.");
    WatchLevel(side, price, lots);
    return;
  }
  g_bfxPendiente = trade.ResultOrder();
  g_bfxPendienteDesde = TimeCurrent();
  g_bfxPendientePrecio = price;`,_="iClose(_Symbol, _Period, 1)",w=null!==i.largo||null!==i.corto?`  // Rests at the level the strategy names, read on the bar that has just
  // closed: no value yet, or a level on the wrong side of that close (a buy
  // stop below it, a buy limit above), and the backtest places no order.
  g_faltaDato = false;
  double base = (side > 0) ? ${i.largo??_} : ${i.corto??_};
  if (g_faltaDato || !(base > 0)) return;
  double level = base ${c} side * EntryOffsetPips * pip;
  if ((level - ${_}) * side ${d?"<=":">="} 0) return;`:`  double level = ${_} ${c} side * EntryOffsetPips * pip;`,k=`//+------------------------------------------------------------------+
//| The entry order, as the backtest places, fills and expires it     |
//+------------------------------------------------------------------+
// At the close of a signal bar, only when flat and with nothing waiting (see
// OnTick): a ${f} order EntryOffsetPips from that close, measured on the bid
// as the backtest's bars are. The header says where a broker and the backtest
// part, and what the robot does there.
void PlaceEntry(int side) {
  double pip = PipSize();
  double bid = ${p};
  double ask = ${b};
${w}
${null===s?`  // A buy triggers on the ask: it rests the spread above the level.
  double spread = ask - bid;`:`  // A buy triggers on the ask: it rests above the level by the spread the
  // backtest charged (BacktestSpreadPips), so its entry, stop and target are
  // the backtest's. When this broker's spread is wider, the order waits for
  // the ask to come down to it instead of resting higher and taking stops
  // the backtest never saw.
  double spread = BacktestSpreadPips * pip;`}
  double market = (side > 0) ? ask : bid;
  double exact = (side > 0) ? level + spread : level;
  double price = BFX_Tick(exact, market);
  // The size, at the price the backtest books this entry at: the level plus
  // the spread for a buy, minus it for a sell. Where a pip's value moves with
  // the price (USDJPY on a dollar account), another price is another lot.
${a.enPips?"":`  // The stop and the target this entry takes, measured now as the backtest
  // measures them (see BFX_Distancias).
  if (!BFX_Distancias(level)) return;
`}  double lots = BFX_BrokerLots(BFX_Lots(level + side * spread));
  if (lots <= 0) return;
  if (${u("price")}) {
    // Already past the level: the backtest fills the order on this bar, at the
    // level; a live account can only take the market, now.
    if (OpenTrade((side > 0) ? ${m} : ${g}, lots)) ${r};
    return;
  }
  if (MathAbs(price - market) < ${l?"MarketInfo(_Symbol, MODE_STOPLEVEL) * _Point":"SymbolInfoInteger(_Symbol, SYMBOL_TRADE_STOPS_LEVEL) * _Point"}) {
    // Nearer than this broker lets an order rest: the robot watches the level.
    WatchLevel(side, price, lots);
    return;
  }
  // Measured from the exact price, as the backtest measures them, not from the
  // one rounded to the tick: two roundings would add up to more than a tick.
  double sl = BFX_Tick(exact - side * ${a.sl} * pip, exact);
  double tp = BFX_Tick(exact + side * ${a.tp} * pip, exact);
${y}
}

// A level the robot watches itself, until it is reached or it expires.
void WatchLevel(int side, double price, double lots) {
  g_bfxVigiladoLado = side;
  g_bfxVigilado = price;
  g_bfxVigiladoLotes = lots;
  g_bfxVigiladoDesde = TimeCurrent();
}`,S=l?`  if (g_bfxPendiente <= 0) return;
  if (!OrderSelect(g_bfxPendiente, SELECT_BY_TICKET)) {
    g_bfxPendiente = 0;
    BFX_Save();
    return;
  }
  if (OrderType() == OP_BUY || OrderType() == OP_SELL) {
    datetime filled = OrderOpenTime();
    if (before > 0 && filled >= before) return;
    BFX_DiarioLleno(OrderTicket(), (OrderType() == OP_BUY) ? 1 : -1, filled, OrderOpenPrice());
    g_bfxPendiente = 0;
    if (BFX_FilledTooLate(filled)) {
      // Filled after its last bar: the opening of the next one jumped past its
      // price before this robot could cancel it. The backtest had cancelled
      // it, so it goes at once, at the market, and is not counted.
      if (OrderCloseTime() == 0 && !BFX_Close("${h.PARA_QUE.tarde}"))
        Print("BotFactoryFX: could not close an entry order filled after it expired: ", g_bfxError);
    } else {
      ${o("filled")};
      if (OrderCloseTime() == 0) AnchorToFill();
    }
    BFX_Save();
  } else if (OrderCloseTime() != 0) {
    g_bfxPendiente = 0;
    BFX_Save();
  }`:`  // Still resting, or not in the terminal's history yet: asked again on the next tick.
  if (g_bfxPendiente == 0 || OrderSelect(g_bfxPendiente) || !HistoryOrderSelect(g_bfxPendiente)) return;
  if (HistoryOrderGetInteger(g_bfxPendiente, ORDER_STATE) == ORDER_STATE_FILLED) {
    datetime filled = (datetime)HistoryOrderGetInteger(g_bfxPendiente, ORDER_TIME_DONE);
    if (before > 0 && filled >= before) return;
    // To the journal, at the price it opened at while the trade is still open.
    BFX_DiarioLleno((long)g_bfxPendiente, ((int)HistoryOrderGetInteger(g_bfxPendiente, ORDER_TYPE) % 2 == 0) ? 1 : -1, filled,
      PositionSelectByTicket(g_bfxPendiente) ? PositionGetDouble(POSITION_PRICE_OPEN) : 0);
    if (BFX_FilledTooLate(filled)) {
      // Filled after its last bar: the opening of the next one jumped past its
      // price before this robot could cancel it. The backtest had cancelled
      // it, so it goes at once, at the market, and is not counted.
      CloseFill(g_bfxPendiente);
    } else {
      ${o("filled")};
      AnchorToFill(g_bfxPendiente);
    }
  }
  g_bfxPendiente = 0;
  BFX_Save();`,T=`// On every tick, and on the first one of a bar only after that bar's close has
// been decided (see OnTick): what happens now belongs to the new bar, as in the
// backtest. When the entry order fills, the trade counts for the day, and its
// stop and target move to the price it filled at. A level the robot watches
// itself is taken at the market when reached.
void PendingEntryOnTick() {
  CheckEntryFill(0);
  if (g_bfxVigiladoLado != 0) {
    int side = g_bfxVigiladoLado;
    double market = (side > 0) ? ${b} : ${p};
    if (${u("g_bfxVigilado")}) {
      g_bfxVigiladoLado = 0;
      if (OpenTrade((side > 0) ? ${m} : ${g}, g_bfxVigiladoLotes)) ${r};
    }
  }
  BFX_Seen();
}

// The entry order this robot left at the broker, if it is no longer resting:
// filled, or cancelled. A fill counts for the day it happened in, as in the
// backtest, and its stop and target move to the price it filled at. With
// \`before\`, only a fill from before that time: one of a bar this robot did not
// see, because the terminal was off.
void CheckEntryFill(datetime before) {
${S}
}

// Whether an entry order that filled at \`filled\` did so after its last bar: it
// can fill from the bar after its signal and during EntryExpiryBars bars more.
bool BFX_FilledTooLate(datetime filled) {
  return(iBarShift(_Symbol, _Period, g_bfxPendienteDesde) - iBarShift(_Symbol, _Period, filled) > EntryExpiryBars);
}${l?"":`

// Out at once, at the market: the position an entry order opened after its last bar.
void CloseFill(ulong order) {
  for (int i = PositionsTotal() - 1; i >= 0; i--) {
    ulong ticket = PositionGetTicket(i);
    if (ticket == 0) continue;
    if (PositionGetInteger(POSITION_IDENTIFIER) != (long)order) continue;
    if (!BFX_Close("${h.PARA_QUE.tarde}", ticket)) Print("BotFactoryFX: could not close an entry order filled after it expired: ", trade.ResultRetcode());
  }
}`}`,$=(e,t,r,o,i,s)=>`  // Filled at its own price: the stop and the target it went with are the
  // backtest's, measured from the exact level (see PlaceEntry).
  if (MathAbs(${e} - g_bfxPendientePrecio) < _Point / 2) return;
  double pip = PipSize();
  double sl = BFX_Tick(${e} - sign * ${a.sl} * pip, ${e});
  double tp = BFX_Tick(${e} + sign * ${a.tp} * pip, ${e});
  if (MathAbs(sl - ${t}) < _Point / 2 && MathAbs(tp - ${r}) < _Point / 2) return;
  double market = (sign > 0) ? ${p} : ${b};
  if ((market - sl) * sign <= 0 || (tp - market) * sign <= 0) {
    // Already past one of them: the backtest has the trade closed; the nearest
    // a live account can come is now, at the market.
    if (!${o}) Print("BotFactoryFX: could not close: ", ${s});
    return;
  }
  if (!${i})
    Print("BotFactoryFX: could not move the stop and the target to the fill: ", ${s});`,E=l?`// The backtest measures the stop and the target from the price the order
// filled at. They went with the order, measured from its price; if it filled
// elsewhere — slippage on a stop, a gap — they move there. (The order is the
// one selected.)
void AnchorToFill() {
  int sign = (OrderType() == OP_BUY) ? 1 : -1;
${$("OrderOpenPrice()","OrderStopLoss()","OrderTakeProfit()",`BFX_Close("${h.PARA_QUE.ajusteAlcanzado}")`,`BFX_Modify("${h.PARA_QUE.ajuste}", sl, tp)`,"g_bfxError")}
}`:`// The backtest measures the stop and the target from the price the order
// filled at. They went with the order, measured from its price; if it filled
// elsewhere — slippage on a stop, a gap — they move there. A position's
// identifier is the ticket of the order that opened it.
void AnchorToFill(ulong order) {
  for (int i = PositionsTotal() - 1; i >= 0; i--) {
    ulong ticket = PositionGetTicket(i);
    if (ticket == 0) continue;
    if (PositionGetInteger(POSITION_IDENTIFIER) != (long)order) continue;
    int sign = (PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY) ? 1 : -1;
    double entry = PositionGetDouble(POSITION_PRICE_OPEN);
${$("entry","PositionGetDouble(POSITION_SL)","PositionGetDouble(POSITION_TP)",`BFX_Close("${h.PARA_QUE.ajusteAlcanzado}", ticket)`,`BFX_Modify("${h.PARA_QUE.ajuste}", ticket, sl, tp)`,"trade.ResultRetcode()").replace(/^ {2}/gm,"    ")}
    return;
  }
}`,v=l?`  for (int i = OrdersTotal() - 1; i >= 0; i--) {
    if (!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
    if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
    if (OrderType() == OP_BUY || OrderType() == OP_SELL) continue;
    int waited = iBarShift(_Symbol, _Period, OrderOpenTime()) - 1;
    if (waited <= EntryExpiryBars) waiting = true;
    if (waited < EntryExpiryBars${n?" && !closing":""}) continue;
    if (!BFX_Delete()) {
      Print("BotFactoryFX: could not cancel the entry order: ", g_bfxError);
      waiting = true;
    }
  }`:`  for (int i = OrdersTotal() - 1; i >= 0; i--) {
    ulong ticket = OrderGetTicket(i);
    if (ticket == 0) continue;
    if (OrderGetString(ORDER_SYMBOL) != _Symbol) continue;
    if (OrderGetInteger(ORDER_MAGIC) != MagicNumber) continue;
    int waited = iBarShift(_Symbol, _Period, (datetime)OrderGetInteger(ORDER_TIME_SETUP)) - 1;
    if (waited <= EntryExpiryBars) waiting = true;
    if (waited < EntryExpiryBars${n?" && !closing":""}) continue;
    if (!BFX_Delete(ticket)) {
      Print("BotFactoryFX: could not cancel the entry order: ", trade.ResultRetcode());
      waiting = true;
    }
  }`,x=`// At the close of each bar: true while the entry order — or the level the
// robot watches — was still waiting at this close, and then no new signal is
// read, as in the backtest. It can fill from the bar after its signal and
// during EntryExpiryBars bars more; at the close of the last one it goes.${n?`
// And when the bar now forming is in the closing window (BFX_InClosingWindow):
// nothing opens in it, so it goes now.`:""}
bool ExpirePendingEntry() {
  bool waiting = false;${n?"\n  bool closing = BFX_InClosingWindow();":""}
${v}
  if (g_bfxVigiladoLado != 0) {
    int watched = iBarShift(_Symbol, _Period, g_bfxVigiladoDesde) - 1;
    if (watched <= EntryExpiryBars) waiting = true;
    if (watched >= EntryExpiryBars${n?" || closing":""}) g_bfxVigiladoLado = 0;
  }
  return(waiting);
}`;return`${k}

${T}

${E}

${x}`}($,r,X,e=>O?`if (BFX_UtcDay(${e}) == ${S?"g_dayStart":"g_currentDay"}) BFX_CountTrade()`:"g_tradesToday++",l,j,c,null!==v)]:[],function(e,t,r=null){let o,i,a="mql4"===t,s=tt(e).sl,n=eY(e),l=a?"AccountEquity()":"AccountInfoDouble(ACCOUNT_EQUITY)",d=(e,t)=>a?`MarketInfo(_Symbol, ${e})`:`SymbolInfoDouble(_Symbol, ${t})`,h=d("MODE_LOTSIZE","SYMBOL_TRADE_CONTRACT_SIZE"),c=d("MODE_TICKSIZE","SYMBOL_TRADE_TICK_SIZE"),u=d("MODE_TICKVALUE","SYMBOL_TRADE_TICK_VALUE"),f=a?"AccountCurrency()":"AccountInfoString(ACCOUNT_CURRENCY)",p=`  double lots = MathMax(0.01, MathRound(equity * fraction / (${s} * pipValue) * 100) / 100);
  return(MathMin(lots, BFX_MaxAffordable(equity, price)));`,b="FIXED_LOT"===n?null!==r?`// FIXED LOT: LotSize lots of the instrument that was measured, of
// BacktestContractSize units each, put in this broker's lots — the same units,
// so the same bet: an index measured at one unit to the lot and traded here in
// lots of ten takes a tenth of the lots — and never more than the account
// could margin: the backtest cut the fixed lot too.
double BFX_Lots(double price) {
  double contract = ${h};
  double lots = (contract > 0) ? LotSize * BacktestContractSize / contract : LotSize;
  return(MathMin(lots, BFX_MaxAffordable(${l}, price)));
}`:`// FIXED LOT: LotSize, as the backtest traded it, and never more than the
// account could margin — the backtest cut the fixed lot too.
double BFX_Lots(double price) {
  return(MathMin(LotSize, BFX_MaxAffordable(${l}, price)));
}`:"RISK_PERCENT"===n?`// RISK PERCENT: the lots at which a full stop loss costs RiskPerTradePct of
// the equity, rounded to 0.01 and never below it, and never more than the
// account could margin. Without a stop or a pip value, 0.01, as the backtest.
double BFX_Lots(double price) {
  double equity = ${l};
  double pipValue = BFX_PipValue(price);
  if (!(${s} > 0) || !(pipValue > 0)) return(0.01);
  double fraction = RiskPerTradePct / 100;
${p}
}`:`// KELLY: the fraction of the equity the Kelly criterion gives from this
// robot's own closed trades — win rate minus loss rate over the payoff ratio,
// at least 1% and at most 25% — lost at a full stop loss. Until 20 trades have
// closed, with a win and a loss among them, RiskPerTradePct. Rounded and
// capped as the backtest does; without a stop or a pip value, 0.01.
double BFX_Lots(double price) {
  double equity = ${l};
  double pipValue = BFX_PipValue(price);
  if (!(${s} > 0) || !(pipValue > 0)) return(0.01);
  double fraction = RiskPerTradePct / 100;
  BFX_KellyStats();
  double closed = g_bfxWins + g_bfxLosses;
  if (closed >= 20 && g_bfxWins > 0 && g_bfxLosses > 0) {
    double winRate = g_bfxWins / closed;
    double avgWin = g_bfxSumWin / g_bfxWins;
    double avgLoss = g_bfxSumLoss / g_bfxLosses;
    double payoff = (avgLoss == 0) ? avgWin : avgWin / avgLoss;
    double kelly = (payoff == 0) ? 0 : winRate - (1 - winRate) / payoff;
    fraction = MathMin(MathMax(kelly, 0.01), 0.25);
  }
${p}
}

${o=`// This robot's own closed trades since it was attached, as the backtest keeps
// them from its first bar: a trade that made money is a win, one that lost is
// a loss, and one that closed at exactly zero is neither.
void BFX_KellyStats() {
  g_bfxWins = 0;
  g_bfxLosses = 0;
  g_bfxSumWin = 0;
  g_bfxSumLoss = 0;`,i=`    if (pnl > 0) {
      g_bfxWins += 1;
      g_bfxSumWin += pnl;
    } else if (pnl < 0) {
      g_bfxLosses += 1;
      g_bfxSumLoss += -pnl;
    }
  }
}`,"mql4"===t?`${o}
  for (int i = 0; i < OrdersHistoryTotal(); i++) {
    if (!OrderSelect(i, SELECT_BY_POS, MODE_HISTORY)) continue;
    if (OrderSymbol() != _Symbol || OrderMagicNumber() != MagicNumber) continue;
    // An entry order cancelled without filling is not a trade.
    if (OrderType() != OP_BUY && OrderType() != OP_SELL) continue;
    if (OrderCloseTime() < g_bfxRunStart) continue;
    double pnl = OrderProfit() + OrderSwap() + OrderCommission();
${i}`:`${o}
  if (!HistorySelect(0, TimeCurrent() + 86400)) return;
  int deals = HistoryDealsTotal();
  for (int i = 0; i < deals; i++) {
    ulong deal = HistoryDealGetTicket(i);
    if (deal == 0) continue;
    if (HistoryDealGetInteger(deal, DEAL_ENTRY) != DEAL_ENTRY_OUT) continue;
    if (HistoryDealGetString(deal, DEAL_SYMBOL) != _Symbol) continue;
    if (HistoryDealGetInteger(deal, DEAL_TIME) < g_bfxRunStart) continue;
    long position = HistoryDealGetInteger(deal, DEAL_POSITION_ID);
    double pnl = HistoryDealGetDouble(deal, DEAL_PROFIT) + HistoryDealGetDouble(deal, DEAL_SWAP)
      + HistoryDealGetDouble(deal, DEAL_COMMISSION) + HistoryDealGetDouble(deal, DEAL_FEE);
    // The deal that opened it says whose trade it is, and carries the rest of the commission.
    bool ours = false;
    for (int j = i - 1; j >= 0; j--) {
      ulong opening = HistoryDealGetTicket(j);
      if (opening == 0 || HistoryDealGetInteger(opening, DEAL_POSITION_ID) != position) continue;
      if (HistoryDealGetInteger(opening, DEAL_ENTRY) != DEAL_ENTRY_IN) continue;
      ours = HistoryDealGetInteger(opening, DEAL_MAGIC) == MagicNumber;
      pnl += HistoryDealGetDouble(opening, DEAL_COMMISSION) + HistoryDealGetDouble(opening, DEAL_FEE);
      break;
    }
    if (!ours) continue;
${i}`}`,m=d("MODE_MINLOT","SYMBOL_VOLUME_MIN"),g=d("MODE_LOTSTEP","SYMBOL_VOLUME_STEP"),y=d("MODE_MAXLOT","SYMBOL_VOLUME_MAX");return`//+------------------------------------------------------------------+
//| Position size, as the backtest computes it                        |
//+------------------------------------------------------------------+
${b}

// What one pip of one lot is worth in the account's currency, at this price.
// With the account in the currency the price is quoted in (EURUSD on a dollar
// account), or in the base of the pair (USDJPY on a dollar account), it is the
// backtest's own arithmetic; for any other pair, your broker's conversion.
double BFX_PipValue(double price) {
  double pip = PipSize();
  double contract = ${h};
  if (SymbolInfoString(_Symbol, SYMBOL_CURRENCY_PROFIT) == ${f}) return(pip * contract);
  if (SymbolInfoString(_Symbol, SYMBOL_CURRENCY_BASE) == ${f}) return(price > 0 ? pip * contract / price : 0);
  double tickSize = ${c};
  return(tickSize > 0 ? ${u} * pip / tickSize : 0);
}

// What one lot is worth in the account's currency, at this price: what the
// margin is taken on.
double BFX_Notional(double price) {
  double contract = ${h};
  if (SymbolInfoString(_Symbol, SYMBOL_CURRENCY_PROFIT) == ${f}) return(contract * price);
  if (SymbolInfoString(_Symbol, SYMBOL_CURRENCY_BASE) == ${f}) return(contract);
  double tickSize = ${c};
  return(tickSize > 0 ? price * ${u} / tickSize : 0);
}

// The most the account could margin at BacktestLeverage — or at its own
// leverage, if that is lower — and never below 0.01 lots, as in the backtest.
double BFX_MaxAffordable(double equity, double price) {
  double leverage = BacktestLeverage;
  double accountLeverage = ${a?"AccountLeverage()":"(double)AccountInfoInteger(ACCOUNT_LEVERAGE)"};
  if (accountLeverage > 0 && accountLeverage < leverage) leverage = accountLeverage;
  if (!(leverage > 0) || !(price > 0) || !(equity > 0)) return(0.01);
  double marginPerLot = BFX_Notional(price) / leverage;
  if (!(marginPerLot > 0)) return(0.01);
  return(MathMax(0.01, MathFloor(equity / marginPerLot * 100) / 100));
}

// The size in this broker's lot steps. A size the broker trades is left as it
// is; one it does not goes to the nearest step. Below its minimum lot the trade
// is not taken — a bigger one would risk more than was measured — and above
// its maximum it is cut to the maximum. Both say so in the Experts log.
double BFX_BrokerLots(double lots) {
  double step = ${g};
  double minimum = ${m};
  double maximum = ${y};
  if (step > 0 && MathAbs(lots / step - MathRound(lots / step)) > 0.000001) lots = NormalizeDouble(MathRound(lots / step) * step, 8);
  if (lots < minimum) {
    Print("BotFactoryFX: the backtest sizes this trade at ", lots, " lots, below this broker's minimum of ", minimum, ". Not taken: a bigger trade would risk more than was measured.");
    return(0);
  }
  if (maximum > 0 && lots > maximum) {
    Print("BotFactoryFX: the backtest sizes this trade at ", lots, " lots, above this broker's maximum of ", maximum, ". It trades the maximum.");
    lots = maximum;
  }
  return(lots);
}`}(e,r,d),`//+------------------------------------------------------------------+
//| Warnings: one door for all of them                                |
//+------------------------------------------------------------------+
// What needs you goes to this terminal's alert window, and also to your phone
// (the MetaTrader app, with your MetaQuotes ID under Tools > Options >
// Notifications) and by e-mail (Tools > Options > Email) when those are set
// up. A robot that stops because of the account cut-off, that will not start,
// or that cannot open a trade should not wait for someone to look at the screen.
void BFX_Avisa(string texto) {
  Alert(texto);
  if (MQLInfoInteger(MQL_TESTER)) return;
  if (NotifyPhone && !SendNotification(StringSubstr(texto, 0, 255)))
    Print("BotFactoryFX: the phone notification did not go out (error ", GetLastError(),
          "): set your MetaQuotes ID under Tools > Options > Notifications, or set NotifyPhone to false.");
  if (NotifyEmail && !SendMail("BotFactoryFX " + _Symbol, texto))
    Print("BotFactoryFX: the e-mail did not go out (error ", GetLastError(),
          "): set it up under Tools > Options > Email, or set NotifyEmail to false.");
}

// A trade that could not be opened. It is tried again at the next signal, and
// a broker that refuses every bar (market closed, not enough margin) would
// fill the phone: the warning waits an hour before it repeats.
datetime g_bfxAvisoDeOrden = 0;   // when the last one went out
void BFX_AvisaDeLaOrden(string detalle) {
  string texto = "BotFactoryFX: " + _Symbol + " could not open a trade: " + detalle + ".";
  if (g_bfxAvisoDeOrden != 0 && TimeCurrent() - g_bfxAvisoDeOrden < 3600) { Print(texto); return; }
  g_bfxAvisoDeOrden = TimeCurrent();
  BFX_Avisa(texto + " It tries again at the next signal; this warning waits an hour before it repeats.");
}

//+------------------------------------------------------------------+
//| The instrument, checked when the robot starts                     |
//+------------------------------------------------------------------+
// A different contract from the one measured: every size is put in this
// broker's lots, the same units as measured (see BFX_Lots), and the journal
// says so: see the header.
bool BFX_InstrumentoCuadra() {${null!==d?`
  double contract = ${"mql4"===r?"MarketInfo(_Symbol, MODE_LOTSIZE)":"SymbolInfoDouble(_Symbol, SYMBOL_TRADE_CONTRACT_SIZE)"};
  if (BacktestContractSize > 0 && contract > 0
      && MathAbs(contract - BacktestContractSize) > BacktestContractSize * 0.000001)
    Print("BotFactoryFX: " + _Symbol + " is traded here in lots of " + DoubleToString(contract, 2)
          + " units, and the strategy was measured with lots of " + DoubleToString(BacktestContractSize, 2)
          + " units: every size is put in this broker's lots, the same units as measured.");`:""}${null!==i?`
  double tick = ${"mql4"===r?"MarketInfo(_Symbol, MODE_TICKSIZE)":"SymbolInfoDouble(_Symbol, SYMBOL_TRADE_TICK_SIZE)"};
  if (tick > 0 && BacktestPipSize < tick * 0.999)
    BFX_Avisa("BotFactoryFX: the pip the strategy was measured in (" + DoubleToString(BacktestPipSize, 8)
          + ") is finer than this broker's price step for " + _Symbol + " (" + DoubleToString(tick, 8)
          + "): its stops and targets are rounded to that step.");`:""}
  if (MQLInfoInteger(MQL_TESTER) == 0
      && (TerminalInfoInteger(TERMINAL_TRADE_ALLOWED) == 0 || MQLInfoInteger(MQL_TRADE_ALLOWED) == 0))
    BFX_Avisa("BotFactoryFX: algorithmic trading is off for " + _Symbol
          + ", so this robot watches but cannot trade until you turn it on (Algo Trading in the toolbar,"
          + " and Allow Algo Trading in the robot's settings).");
  return(true);
}`,`//+------------------------------------------------------------------+
//| The broker's trading session                                      |
//+------------------------------------------------------------------+
// Whether this broker lets anyone trade the symbol now, by its own trading
// sessions (the symbol's specification, Sessions). A symbol with none on
// record for today is taken as open: there is nothing to wait for.
bool BFX_SesionAbierta() {
  MqlDateTime ahora;
  TimeToStruct(TimeCurrent(), ahora);
  int segundo = ahora.hour * 3600 + ahora.min * 60 + ahora.sec;
  datetime desde = 0;
  datetime hasta = 0;
  bool alguna = false;
  for (int k = 0; k < 10; k++) {
    if (!SymbolInfoSessionTrade(_Symbol, (ENUM_DAY_OF_WEEK)ahora.day_of_week, k, desde, hasta)) break;
    alguna = true;
    int a = (int)(desde % 86400);
    int b = (int)(hasta % 86400);
    if (b == 0 && hasta > desde) b = 86400;
    if (segundo >= a && segundo < b) return(true);
  }
  return(!alguna);
}`,`//+------------------------------------------------------------------+
//| The heartbeat: what BotFactoryFX reads to know how this robot is  |
//+------------------------------------------------------------------+
// A small file in the terminals' common folder, where the BotFactoryFX
// connector also writes: rewritten when the robot starts, every minute and
// after every decision. It says which robot this is, the bar it last decided
// on, the time of the last price it saw and whether the account cut-off has
// stopped it. The program reads it to warn you when a robot stops beating,
// stops deciding while the market moves, or trips its cut-off. It is only
// written here; nothing is sent anywhere.
string BFX_FicheroDelLatido() {
  return "${eZ(r)}\\\\robots\\\\" + _Symbol + "_" + IntegerToString(MagicNumber) + ".txt";
}

void BFX_Latido() {
  if (MQLInfoInteger(MQL_TESTER)) return;
  int h = FileOpen(BFX_FicheroDelLatido(), FILE_WRITE | FILE_TXT | FILE_ANSI | FILE_COMMON);
  if (h == INVALID_HANDLE) return;
  // FileWrite ends each line itself (FILE_TXT).
  FileWrite(h, "symbol=" + _Symbol);
  FileWrite(h, "magic=" + IntegerToString(MagicNumber));
  FileWrite(h, "name=" + StrategyName);
  FileWrite(h, "period=" + IntegerToString(PeriodSeconds(_Period)));
  FileWrite(h, "gmt=" + IntegerToString((long)TimeGMT()));
  FileWrite(h, "server=" + IntegerToString((long)TimeCurrent()));
  FileWrite(h, "decided=" + IntegerToString((long)g_lastBarTime));
  FileWrite(h, "halted=${P?'" + (g_killHalted ? "1" : "0")':'0"'});
  FileClose(h);
}

void OnTimer() {
  BFX_Latido();
}`,(u=C.includes("ServerUtcOffsetHours"),_=(y="mql4"===r)?`// A trade at the market, or the entry order left waiting: MQL4 sends both with
// OrderSend. Its error, if any, stays in g_bfxError: GetLastError() empties
// itself when read, and it is read here.
int BFX_Send(string que, int type, double lots, double price, int slippage, double sl, double tp) {
  int ticket = OrderSend(_Symbol, type, lots, price, slippage, sl, tp, "BFX:" + StrategyName, MagicNumber, 0,
    (type % 2 == 0) ? clrBlue : clrRed);
  g_bfxError = (ticket < 0) ? GetLastError() : 0;
  double got = 0;
  if (ticket >= 0 && type <= OP_SELL && OrderSelect(ticket, SELECT_BY_TICKET)) got = OrderOpenPrice();
  BFX_AnotaOrden(que, ticket, (type % 2 == 0) ? 1 : -1, lots, price, sl, tp, ticket >= 0, g_bfxError, got);
  return(ticket);
}

// The selected trade, closed at the market; que says why.
bool BFX_Close(string que) {
  int ticket = OrderTicket();
  int side = (OrderType() == OP_BUY) ? 1 : -1;
  double lots = OrderLots();
  double asked = (side > 0) ? Bid : Ask;
  bool ok = OrderClose(ticket, lots, asked, 5, clrYellow);
  g_bfxError = ok ? 0 : GetLastError();
  double got = 0;
  if (ok && OrderSelect(ticket, SELECT_BY_TICKET)) got = OrderClosePrice();
  BFX_AnotaOrden(que, ticket, side, lots, asked, 0, 0, ok, g_bfxError, got);
  return(ok);
}

// The selected trade's stop and target, moved; que says why.
bool BFX_Modify(string que, double sl, double tp) {
  int ticket = OrderTicket();
  int side = (OrderType() == OP_BUY) ? 1 : -1;
  bool ok = OrderModify(ticket, OrderOpenPrice(), sl, tp, 0, clrGreen);
  g_bfxError = ok ? 0 : GetLastError();
  BFX_AnotaOrden(que, ticket, side, 0, 0, sl, tp, ok, g_bfxError, 0);
  return(ok);
}

// The selected entry order, taken away: it expired.
bool BFX_Delete() {
  int ticket = OrderTicket();
  int side = (OrderType() % 2 == 0) ? 1 : -1;
  bool ok = OrderDelete(ticket);
  g_bfxError = ok ? 0 : GetLastError();
  BFX_AnotaOrden("${h.PARA_QUE.quitar}", ticket, side, 0, 0, 0, 0, ok, g_bfxError, 0);
  return(ok);
}`:`// The price an order filled at: the broker's answer, or else its deal.
double BFX_Obtenido() {
  double got = trade.ResultPrice();
  ulong deal = trade.ResultDeal();
  if (got == 0 && deal > 0 && HistoryDealSelect(deal)) got = HistoryDealGetDouble(deal, DEAL_PRICE);
  return got;
}

// A trade, opened at the market.
bool BFX_Open(ENUM_ORDER_TYPE type, double lots, double price, double sl, double tp) {
  bool ok = trade.PositionOpen(_Symbol, type, lots, price, sl, tp, "BFX:" + StrategyName);
  BFX_AnotaOrden("${h.PARA_QUE.entrada}", (long)trade.ResultOrder(), (type == ORDER_TYPE_BUY) ? 1 : -1, lots, price, sl, tp, ok,
    (int)trade.ResultRetcode(), BFX_Obtenido());
  return ok;
}

// The entry order, left waiting at the broker.
bool BFX_Place(ENUM_ORDER_TYPE type, double lots, double price, double sl, double tp) {
  bool ok = trade.OrderOpen(_Symbol, type, lots, 0.0, price, sl, tp, ORDER_TIME_GTC, 0, "BFX:" + StrategyName);
  BFX_AnotaOrden("${h.PARA_QUE.orden}", (long)trade.ResultOrder(), ((int)type % 2 == 0) ? 1 : -1, lots, price, sl, tp, ok,
    (int)trade.ResultRetcode(), 0);
  return ok;
}

// A trade, closed at the market; que says why.
bool BFX_Close(string que, ulong ticket) {
  int side = 0;
  double lots = 0;
  double asked = 0;
  if (PositionSelectByTicket(ticket)) {
    side = (PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY) ? 1 : -1;
    lots = PositionGetDouble(POSITION_VOLUME);
    asked = (side > 0) ? SymbolInfoDouble(_Symbol, SYMBOL_BID) : SymbolInfoDouble(_Symbol, SYMBOL_ASK);
  }
  bool ok = trade.PositionClose(ticket);
  BFX_AnotaOrden(que, (long)ticket, side, lots, asked, 0, 0, ok, (int)trade.ResultRetcode(), BFX_Obtenido());
  return ok;
}

// A trade's stop and target, moved; que says why.
bool BFX_Modify(string que, ulong ticket, double sl, double tp) {
  int side = 0;
  if (PositionSelectByTicket(ticket)) side = (PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY) ? 1 : -1;
  bool ok = trade.PositionModify(ticket, sl, tp);
  BFX_AnotaOrden(que, (long)ticket, side, 0, 0, sl, tp, ok, (int)trade.ResultRetcode(), 0);
  return ok;
}

// The entry order, taken away: it expired.
bool BFX_Delete(ulong ticket) {
  int side = 0;
  if (OrderSelect(ticket)) side = ((int)OrderGetInteger(ORDER_TYPE) % 2 == 0) ? 1 : -1;
  bool ok = trade.OrderDelete(ticket);
  BFX_AnotaOrden("${h.PARA_QUE.quitar}", (long)ticket, side, 0, 0, 0, 0, ok, (int)trade.ResultRetcode(), 0);
  return ok;
}`,`//+------------------------------------------------------------------+
//| The journal: every bar decided and every order sent               |
//+------------------------------------------------------------------+
// One line for each bar this robot decides — its close as the robot saw it,
// what the exit, long and short rules said and, if it did not enter, why —
// and one for each order it sends: what for, the price asked, what the broker
// answered and the price it filled at. BotFactoryFX reads it next to the
// backtest on the same bars and tells, bar by bar, where the two part. A file
// a month in the terminals' common folder, next to the heartbeat; nothing is
// sent anywhere, and nothing is written in the Strategy Tester.
datetime g_bfxVela = 0;   // the bar the orders being sent belong to: see OnTick${y?`
int      g_bfxError = 0;  // the error of the last order sent through the doors below`:""}

string BFX_FicheroDelDiario() {
  string dia = TimeToString(TimeCurrent(), TIME_DATE);   // yyyy.mm.dd
  return "${eZ(r)}\\\\${h.DIARIO_CARPETA}\\\\" + _Symbol + "_" + IntegerToString(MagicNumber) + "_"
    + StringSubstr(dia, 0, 4) + StringSubstr(dia, 5, 2) + ".csv";
}

void BFX_Diario(string linea) {
  if (MQLInfoInteger(MQL_TESTER)) return;
  int h = FileOpen(BFX_FicheroDelDiario(), FILE_READ | FILE_WRITE | FILE_TXT | FILE_ANSI | FILE_COMMON | FILE_SHARE_READ);
  if (h == INVALID_HANDLE) return;
  // A new month starts a new file, and its first line says whose it is.
  if (FileSize(h) == 0)
    FileWrite(h, "${h.DIARIO_CABECERA},${h.DIARIO_VERSION},${r}," + _Symbol + "," + IntegerToString(MagicNumber) + ","
      + IntegerToString(PeriodSeconds(_Period)) + "," + StrategyName);
  FileSeek(h, 0, SEEK_END);
  FileWrite(h, linea);
  FileClose(h);
}

// It starts, or starts again: the balance it starts with, and ${u?"the hours it\n// takes off the server's clock to count in UTC (ServerUtcOffsetHours).":"0 for the hours it\n// takes off the server's clock: it counts nothing by the clock."}
void BFX_DiarioArranca() {
  BFX_Diario("S," + IntegerToString((long)TimeCurrent()) + "," + DoubleToString(${y?"AccountBalance()":"AccountInfoDouble(ACCOUNT_BALANCE)"}, 2)${u?' + "," + IntegerToString(ServerUtcOffsetHours)':' + ",0"'});
}

// A bar decided: when it opened, its close as this robot saw it, what the
// exit, long and short rules said, and why it did not enter if it did not:
// P a trade open, W an entry order waiting, D the day's limits (or the
// cut-off, the trading hours, Friday), - nothing stopped it.
void BFX_DiarioVela(bool salir, bool largo, bool corto, string puerta) {
  BFX_Diario("B," + IntegerToString((long)iTime(_Symbol, _Period, 1)) + "," + DoubleToString(iClose(_Symbol, _Period, 1), _Digits)
    + "," + (salir ? "1" : "0") + "," + (largo ? "1" : "0") + "," + (corto ? "1" : "0") + "," + puerta);
}

// An order: the bar it belongs to, when, what for, its ticket, buy (1) or sell
// (-1) — the side of the trade it opens, closes or moves —, the lots, the price
// asked, the stop and the target sent, whether it went through, what the
// broker answered and the price it filled at (0 if nothing filled).
void BFX_AnotaOrden(string que, long ticket, int side, double lots, double asked, double sl, double tp, bool ok, int code, double got) {
  BFX_Diario("O," + IntegerToString((long)g_bfxVela) + "," + IntegerToString((long)TimeCurrent()) + "," + que
    + "," + IntegerToString(ticket) + "," + IntegerToString(side) + "," + DoubleToString(lots, 3)
    + "," + DoubleToString(asked, _Digits) + "," + DoubleToString(sl, _Digits) + "," + DoubleToString(tp, _Digits)
    + "," + (ok ? "1" : "0") + "," + IntegerToString(code) + "," + DoubleToString(got, _Digits));
}

// An entry order seen filled: the bar it filled in, when, its ticket, its side
// and the price (0 when it can no longer be read).
void BFX_DiarioLleno(long ticket, int side, datetime filled, double price) {
  BFX_Diario("F," + IntegerToString((long)iTime(_Symbol, _Period, iBarShift(_Symbol, _Period, filled))) + "," + IntegerToString((long)filled)
    + "," + IntegerToString(ticket) + "," + IntegerToString(side) + "," + DoubleToString(price, _Digits));
}

//+------------------------------------------------------------------+
//| Every order goes out through one of these doors, to the journal   |
//+------------------------------------------------------------------+
${_}`),...N?[(f=!s?null:"utc"===s.kind?0:null===s.offsetS?null:Math.round(s.offsetS/3600),w=e=>`${e>=0?"+":""}${e}`,k=`//+------------------------------------------------------------------+
//| ServerUtcOffsetHours, checked against this server's clock        |
//+------------------------------------------------------------------+
// Measured on each new bar, from the time of the tick that opened it (it
// changes with daylight saving), and reported once per offset. Never in the
// Strategy Tester: there TimeGMT() is the simulated server time and the
// offset always reads 0.`,null===f?`${k}
// The clock of the history this robot was measured on is not known, so the
// setting cannot be checked: the offset is only written to the Experts log.
void BFX_CompruebaHuso() {
  if (MQLInfoInteger(MQL_TESTER)) return;
  int medido = (int)MathRound((double)(TimeCurrent() - TimeGMT()) / 3600.0);
  if (medido == g_husoAvisado) return;
  g_husoAvisado = medido;
  Print("BotFactoryFX: this server runs at UTC", (medido >= 0 ? "+" : ""), medido, ". The clock of the history this robot was measured on is not known, so ServerUtcOffsetHours (", ServerUtcOffsetHours, ") cannot be checked: see the header.");
}`:`${k}
// The history this robot was measured on ran at UTC${w(f)}, so the right
// setting is this server's offset minus ${f}.
void BFX_CompruebaHuso() {
  if (MQLInfoInteger(MQL_TESTER)) return;
  int medido = (int)MathRound((double)(TimeCurrent() - TimeGMT()) / 3600.0);
  if (medido == g_husoAvisado) return;
  g_husoAvisado = medido;
  int debe = medido - ${f};
  if (ServerUtcOffsetHours == debe) {
    Print("BotFactoryFX: ServerUtcOffsetHours = ", ServerUtcOffsetHours, " matches this server (UTC", (medido >= 0 ? "+" : ""), medido, ").");
    return;
  }
  string aviso = "BotFactoryFX: ServerUtcOffsetHours is " + IntegerToString(ServerUtcOffsetHours)
    + " and should be " + IntegerToString(debe) + ": this server runs at UTC" + (medido >= 0 ? "+" : "") + IntegerToString(medido)
    + " and the history was measured at UTC${w(f)}. Until it is changed, the day and the hours this robot counts are shifted.";
  BFX_Avisa(aviso);
}`)]:[],`//+------------------------------------------------------------------+
//| Trade execution                                                  |
//+------------------------------------------------------------------+
${eh}`].join("\n\n");return{cabecera:function(e,r,o,i,a,s=null){let l=eG(e),d=eY(e),h=e8(e),c=e4(e),u="//+------------------------------------------------------------------+",f=h?"HOW IT ENTERS, HOW MUCH IT TRADES, AND WHEN TIME CLOSES IT":"HOW IT ENTERS AND HOW MUCH IT TRADES",p=[u,`//| ${f}`,"//|"],b=e=>{p.push(...eN(e,"//| ","//| ")),p.push("//|")};if("MARKET"===l.tipo)b("Entry: at the market, on the first tick after the close of the signal bar. The backtest enters there too: at the opening price of the next bar, with its stop and target measured from it. Across a gap — a weekend, news — that opening price is where the market opens, for both.");else{let e="STOP"===l.tipo?"a buy stop EntryOffsetPips above that close, or a sell stop as far below it":"a buy limit EntryOffsetPips below that close, or a sell limit as far above it";b(`Entry: a pending ${l.tipo} order, as the backtest placed it. At the close of a signal bar, and only with no position and no order already waiting, it leaves ${e}. The order can fill from the next bar and during EntryExpiryBars bars more; at the close of the last one it is cancelled. The robot counts those bars itself: the order carries no broker expiry time. While it waits it is this robot's one position, and no new signal is read.`),b("The level is measured on the bid, as the backtest's bars are. A buy triggers on the ask, so a buy order rests "+(null===s?"the spread of the moment it is placed above the level. ":"above the level by the spread the backtest charged, BacktestSpreadPips: at an hour when your broker's spread is wider, the order waits for the ask to come down to it, where the backtest fills it, instead of resting higher. ")+"The stop and the target go with the order, measured from its price, and move to the price it actually fills at, which is where the backtest measures them from."),b("Where a broker cannot do what the backtest did. The backtest fills a resting stop order at its own price when the market jumps past it while trading; a broker fills it after the gap, at a worse price. After the market was closed — a weekend — both fill it at the opening. If the price is already past the level when the order would be placed, the robot enters at the market at once, on the bar the backtest fills it, and the backtest fills it at that same opening. If the broker will not hold an order that close to the price (its minimum stop distance), or refuses it, the robot watches the level itself and enters at the market when it is reached; that watch lives only in memory, so restarting the terminal loses it. An order left at the broker survives a restart and expires as it should, and if it fills while the terminal is off, the robot counts it and moves its stop and target to the fill when it starts again."),b("No tick comes between the close of a bar and the opening of the next, so nothing can cancel an order in between. If the next bar opens past the price of an order whose last bar has just closed, the broker fills it at that first tick; the backtest had already cancelled it, so the robot closes it at once, at the market, and does not count it as the day's trade.")}let m=`never more than the account can margin at 1:${o} (BacktestLeverage), the ceiling the backtest applied to every trade`+(o<n.DEFAULT_LEVERAGE?` (the instrument's own, as the file you measured records it, below the usual 1:${n.DEFAULT_LEVERAGE})`:"")+", or at the account's own leverage if that is lower";"FIXED_LOT"===d?b(null!==i?`Size: LotSize, the fixed lot the backtest traded, in lots of BacktestContractSize units, the instrument that was measured: put in your broker's lots, the same units, and ${m}.`:`Size: LotSize, the fixed lot the backtest traded, and ${m}.`):"RISK_PERCENT"===d?b(`Size: the lots at which a full stop loss costs RiskPerTradePct of the equity, as the backtest computes them: equity x RiskPerTradePct / 100 / (${"PIPS"===(0,t.modoDelStop)(e.risk)?"StopLossPips":"the stop's distance in pips"} x the value of one pip of one lot), rounded to 0.01 lots and never below 0.01, and ${m}.`):(b(`Size: the Kelly fraction of the equity lost at a full stop loss, estimated as the backtest estimates it from the trades this robot has closed: the win rate minus the loss rate over the ratio of the average win to the average loss, at least 1% and at most 25%. Until 20 trades have closed, with at least one win and one loss among them, it risks RiskPerTradePct instead. Rounded to 0.01 lots, never below 0.01, and ${m}.`),b("IT STARTS ITS KELLY STATISTICS FROM ZERO, as the backtest did at its first bar: it counts only the trades this robot closes from the moment it is attached, never the backtest's, and a restart starts them from zero again."+("mql4"===r?" MetaTrader 4 shows an expert only the closed trades its Account History tab has loaded: set that tab to All History, or the robot counts fewer trades than it has closed.":""))),null!==i&&(b(`Pips: every distance in pips — ${"PIPS"===(0,t.modoDelStop)(e.risk)?"StopLossPips, TakeProfitPips":"the stop and the target once measured"}${"MARKET"===l.tipo?"":", EntryOffsetPips"}, break-even and the trailing stop — is counted in the pip of the instrument that was measured, BacktestPipSize (${e2(i)} in price), not in the digits your broker quotes the symbol with. Check that your broker quotes it at the same scale as the history you measured.`),b("Contract: the robot compares this symbol's contract — the units in one lot — with BacktestContractSize, the one measured, and works every size in the units measured: a fixed lot measured at one unit to the lot and traded where the lot is ten units is a tenth of the lots here, the same bet. When they differ the Experts log says so. It also warns when the measured pip is finer than the broker's price step, and when algorithmic trading is off.")),b("The value of a pip comes from your broker, in your account's currency. The size is then put in your broker's lot steps; below its minimum lot the trade is not taken, and the Experts log says why."),[e.entryLong,e.entryShort,e.exit].some(e=>e.conditions.some(e=>eb(e).some(({ref:e})=>"MFI"===e.type)))&&b("MFI weighs each bar by its volume. The backtest took it from the volume column of the file you measured, and a file with no volume column reads as no volume at all, and MFI as 100 on every bar. MetaTrader's MFI reads your broker's tick volume: the same only if the history you measured came from this broker's MetaTrader. Check that the file had volume before trusting a rule on MFI."),eV(e)&&b("Break-even and the trailing stop move the stop where the backtest moves it. If that is nearer the price than your broker lets a stop be (its minimum stop distance), the robot watches it itself and closes at the market when it is reached, and hands it to the broker as soon as the price has moved far enough; that watch lives only in memory until then, so a restart loses it until the next bar is decided."),b("If the market opens beyond the stop or the target, the broker fills it at the opening price. So does the backtest whenever the market was closed between the two bars — a weekend, a holiday, the night between two daily bars; between two bars with the market open it fills at the level's own price. The robot then decides the bar before as the backtest did, with the trade still open at its close: no new entry on that bar's signal."),b(`Every price goes to the broker rounded to its tick, as a broker requires: the stop, the target${"MARKET"===l.tipo?"":", the entry order"} and each move of the stop. The backtest does not round, so a level it computes between two ticks — a distance in fractions of a point, a trailing stop measured in ATR — is put on the tick beyond it, away from the market: the bars reach it on the same bar as the backtest's, and it fills less than a tick away.`),h&&(b("Time exits, counted as the backtest counts them: at the close of a bar, after the stop, the target and the exit rule, the trade closes at the market once it has been open MaxBarsInTrade bars of this chart, or MaxMinutesInTrade minutes from the open of the bar it is counted from to the open of the bar that has just closed. "+("MARKET"===l.tipo?"A trade is counted from its signal bar, as the backtest counts an entry at the market.":"A trade is counted from the bar its order filled on, as the backtest counts it.")+" The robot's order fills on the first tick after that close, and the backtest fills it at the next bar's opening price: across a gap — a weekend, news — that is where the market opens, for both."),b("The closing hour and the Friday close come BEFORE the gap they are there to avoid. At the first tick of each bar the robot reads the bar now forming, on its own clock and length and with no price it has not had: if any part of it falls between CloseAtHourUtc and the next hour"+(null!==h.viernes?", or it ends after CloseOnFridayHourUtc on a Friday or is a weekend bar":"")+", it is in the closing window. In it nothing is open, as in the backtest: what is open closes at the market on that first tick, no new trade opens, and a waiting entry order is deleted. On H1 that is the bar that opens at that hour; on H4 or D1, the bar that holds it, so the trade closes at its open, before the hour. On D1 or longer every bar reaches every hour: with CloseAtHourUtc on, the robot does not trade. If the opening of that bar has already gone past a waiting order's level, the broker fills it with that first tick, before the robot can delete it, and the robot closes it at once: a trade of costs only, that the backtest does not have."),null!==h.viernes&&b("The Friday close: from the first bar that reaches CloseOnFridayHourUtc on Friday until Monday 00:00 UTC — the weekend too, on a market that trades at the weekend — nothing stays open and nothing new opens, as in the backtest. If your broker closes before that hour, pick one while the market is still open: otherwise no Friday bar reaches it, and a trade stays open past the weekend gap."),null===h.hora||e5(e)||b("The backtest read each bar's hour as UTC. MetaTrader stamps bars with its server's clock, so the hour is read after taking ServerUtcOffsetHours off: leave it at 0 if the history you measured came from this broker's MetaTrader, and set it to the server's offset from UTC (2 or 3 at most brokers, changing with daylight saving) if that history was cut in UTC.")),e5(e)&&b((h?.hora!=null?"The backtest read each bar's hour as UTC, and started each day of the daily limits (MaxTradesPerDay, MaxDailyLossPct) at midnight UTC. MetaTrader stamps bars with its server's clock, so both are read ":"Daily limits (MaxTradesPerDay, MaxDailyLossPct): the backtest started each day at midnight UTC. MetaTrader stamps bars with its server's clock, so the day is read ")+"after taking ServerUtcOffsetHours off: leave it at 0 if the history you measured came from this broker's MetaTrader, and set it to the server's offset from UTC (2 or 3 at most brokers, changing with daylight saving) if that history was cut in UTC."),a&&b("The backtest took the previous day's levels (SESSION_HIGH, SESSION_LOW, SESSION_OPEN, SESSION_CLOSE) from the UTC day before the one that holds the bar it reads, and so does this robot, building that day from the bars of the series it reads"+(h?.hora!=null||e5(e)?", on the same clock: ServerUtcOffsetHours, as above.":". MetaTrader stamps bars with its server's clock, so a bar's day is read after taking ServerUtcOffsetHours off: leave it at 0 if the history you measured came from this broker's MetaTrader, and set it to the server's offset from UTC (2 or 3 at most brokers, changing with daylight saving) if that history was cut in UTC."));let g=e7(e);if(g){let t=h?.hora!=null||e5(e)||a;b(`Trading hours: a new trade, or a new entry order, only on the signal of a bar that opens from ${g.desde}:00 up to ${g.hasta}:00 UTC (TradeFromHourUtc, TradeToHourUtc${g.desde>g.hasta?", across midnight":""}); what is open goes on as usual, as in the backtest`+(t?". Read on the same clock: ServerUtcOffsetHours, as above.":". MetaTrader stamps bars with its server's clock, so the hour is read after taking ServerUtcOffsetHours off: leave it at 0 if the history you measured came from this broker's MetaTrader, and set it to the server's offset from UTC if that history was cut in UTC."))}let y=e$(e);return y&&b("The rules read the hour a bar opens at (HOUR, 0 to 23) or its day of the week (DAY_OF_WEEK, 1 Monday to 7 Sunday), and the backtest read both as UTC"+(h?.hora!=null||e5(e)||a||g?". Read on the same clock: ServerUtcOffsetHours, as above.":". MetaTrader stamps bars with its server's clock, so they are read after taking ServerUtcOffsetHours off: leave it at 0 if the history you measured came from this broker's MetaTrader, and set it to the server's offset from UTC if that history was cut in UTC.")),(0,t.llevaCorteDeCuenta)(e.mm)&&b("The account cut-off: once the balance falls KillMaxDrawdownPct from its peak, or KillMaxConsecutiveLosses trades in a row lose, or this UTC week's loss (from Monday 00:00 UTC) reaches KillMaxWeeklyLossPct of the balance the week opened with, this robot opens nothing more — and it stays that way after a restart, until you reset it: set KillSwitchReset to true, start the robot, then set it back to false. It is measured on the closed balance, as in the backtest, and checked when the robot is flat, so nothing is open or waiting when it trips; the trade that was open was bounded by its stop. When it trips it says why in an alert"+(h?.hora!=null||e5(e)||a||g||y?". The week is read on the same clock: ServerUtcOffsetHours, as above.":". MetaTrader stamps bars with its server's clock, so the week is read after taking ServerUtcOffsetHours off: leave it at 0 if the history you measured came from this broker's MetaTrader, and set it to the server's offset from UTC if that history was cut in UTC.")),(h&&(null!==h.hora||null!==h.viernes)||c||a||g||y)&&b("ServerUtcOffsetHours is checked: outside the Strategy Tester, on each new bar the robot measures its server's offset from UTC and writes it to the Experts log, with an alert when the setting does not match the clock of the history it was measured on (named in the block at the top, when it is known)."),b("Restarts: the backtest never restarts; a terminal does. The last bar this robot decided on is kept in the terminal's global variables (F3), under BFX.<symbol>.<chart period>.<MagicNumber>, so a restart in the middle of a bar does not decide that bar again"+(e5(e)?", and so are the day it is counting, its trades and its starting balance, so a restart during the day goes on counting that day":"")+((0,t.llevaCorteDeCuenta)(e.mm)?", and so is the account cut-off: the balance's peak, the week it is counting and whether it has tripped":"")+". Two copies of this robot on the same symbol and chart period need different MagicNumbers."),p[p.length-1]=u,`${p.join("\n")}
`}(e,r,o,i,a,c),tamano:R,ajustes:C,estado:U,alArrancar:H,mismaVela:W,trasDecidir:K,alCerrar:J,funciones:ec,compruebaHuso:N?"  BFX_CompruebaHuso();\n":"",arranqueDelDia:O?"  // The day it counts, and what it had already done before a restart: see BFX_Recover.\n  BFX_Recover();\n"+(P?`  // The account cut-off, if it tripped before this start: see BFX_KillSwitch.
  if (KillSwitchReset) {
    g_killHalted = false;
    g_killPeak = 0;
    BFX_Save();
    Print("Account cut-off reset: this robot trades again. Set KillSwitchReset back to false.");
  } else if (g_killHalted) {
    Print("Account cut-off: this robot has tripped it and opens nothing more. To resume, set KillSwitchReset to true and start it again.");
  }
`:""):`${S?"  g_dayStart = TimeDay(TimeCurrent());\n  g_dayStartBalance = AccountBalance();\n":"  MqlDateTime initDt;\n  TimeToStruct(TimeCurrent(), initDt);\n  g_currentDay = initDt.day;\n  g_dayStartBalance = AccountInfoDouble(ACCOUNT_BALANCE);\n"}  // What it had already done before a restart: see BFX_Recover.
  BFX_Recover();
`}}let ti=new Set(["SMA","EMA","SMMA","LWMA","PSAR","RSI","STOCH_K","STOCH_D","CCI","WILLIAMS_R","DEMARKER","MFI","MACD","MACD_SIGNAL","MACD_HIST","AO","AC","TRIX","ATR","STDDEV","BB_UPPER","BB_MIDDLE","BB_LOWER","BB_WIDTH","KELTNER_UPPER","KELTNER_LOWER","CHAIKIN_VOL"]);function ta(e){return"patron"+e.split("_").map(e=>e[0]+e.slice(1).toLowerCase()).join("")}function ts(e){return"refP"+ta(e).slice(1)}let tn={precio:(e,t)=>`${0===t?"b":"p"}.${({open:"getOpen",high:"getHigh",low:"getLow",close:"getClose"})[e]}()`,abs:e=>`Math.abs(${e})`,max:(e,t)=>`Math.max(${e}, ${t})`,min:(e,t)=>`Math.min(${e}, ${t})`,y:"&&",o:"||"},tl=new Set(["M1","M5","M15","M30","H1","H4","D1","W1","MN"]),td=`    private static double fieldOf(IBar b, char field) {
        return field == 'O' ? b.getOpen() : field == 'H' ? b.getHigh() : field == 'L' ? b.getLow() : b.getClose();
    }`;function th(e,t,r){if("CUSTOM"===e.type)return es(ea(e,e=>th(e,t,r),`0.0 /* custom formula "${e.label??""}" could not be read */`),"java");let o=e.barsAgo+("_prev2"===t?2:+!!t),i=e.seriesId??"primary";if("primary"!==i){let t=r.series.get(i);if(!t)throw new k.ErrorConPlantilla('JForex: series "{series}" is not in the map of reference series',{series:i});return tc(e,o,t,r)}if(r.graficoPorHora)return tc(e,o,r.graficoPorHora,r);let a=1+o;if((0,u.esPatronDeVela)(e.type))return`${ta(e.type)}(${a})`;let s=e=>{let t=["bar","prevBar","prev2Bar"][o];return t?`${t}.${({O:"getOpen",H:"getHigh",L:"getLow",C:"getClose"})[e]}()`:(r.usados.add("priceAt"),`priceAt(${a}, '${e}')`)},n=e=>(r.usados.add("sessionLevel"),`sessionLevel(${o}, '${e}')`);switch(e.type){case"CLOSE":return s("C");case"OPEN":return s("O");case"HIGH":return s("H");case"LOW":return s("L");case"PREV_CLOSE":{let e=["bar","prevBar","prev2Bar"][o+1];if(e)return`${e}.getClose()`;return r.usados.add("priceAt"),`priceAt(${a+1}, 'C')`}case"SESSION_HIGH":return n("H");case"SESSION_LOW":return n("L");case"SESSION_OPEN":return n("O");case"SESSION_CLOSE":return n("C");case"HOUR":return r.usados.add("clockAt"),`hourAt(${a})`;case"DAY_OF_WEEK":return r.usados.add("clockAt"),`dayAt(${a})`;case"RANGE":return`(${s("H")} - ${s("L")})`;case"BODY":return`Math.abs(${s("C")} - ${s("O")})`;case"SMA":return`indicators.sma(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${a})`;case"EMA":return`indicators.ema(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${a})`;case"SMMA":return`indicators.smma(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${a})`;case"LWMA":return`indicators.lwma(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${a})`;case"RSI":return`indicators.rsi(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${a})`;case"ATR":return`atrAt(${e.period}, ${a})`;case"ADX":return`indicators.adx(instrument, period, OfferSide.BID, ${e.period}, ${a})`;case"PSAR":return`indicators.sar(instrument, period, OfferSide.BID, ${l.PSAR_PASO}, ${l.PSAR_MAXIMO}, ${a})`;case"STOCH_K":return`indicators.stoch(instrument, period, OfferSide.BID, ${e.period}, 1, IIndicators.MaType.SMA, 3, IIndicators.MaType.SMA, ${a})[0]`;case"STOCH_D":return`indicators.stoch(instrument, period, OfferSide.BID, ${e.period}, 1, IIndicators.MaType.SMA, 3, IIndicators.MaType.SMA, ${a})[1]`;case"CCI":return`indicators.cci(instrument, period, OfferSide.BID, ${e.period}, ${a})`;case"WILLIAMS_R":return`indicators.willr(instrument, period, OfferSide.BID, ${e.period}, ${a})`;case"MFI":return`indicators.mfi(instrument, period, OfferSide.BID, ${e.period}, ${a})`;case"DEMARKER":return`deMarker(${e.period}, ${a})`;case"RVI":return`rviAt(${e.period}, ${a})`;case"MACD":case"MACD_SIGNAL":case"MACD_HIST":{let{fast:t,slow:r,signal:o}=(0,w.unpackMacdSignalPeriod)(e.period),i={MACD:0,MACD_SIGNAL:1,MACD_HIST:2}[e.type];return`indicators.macd(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${r}, ${o}, ${a})[${i}]`}case"AO":return`ao(${a})`;case"AC":return`ac(${a})`;case"TRIX":return`indicators.trix(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${a})`;case"STDDEV":return`indicators.stdDev(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, 1, ${a})`;case"BB_UPPER":{let{period:t,dev:r}=(0,w.unpackBollingerPeriod)(e.period);return`indicators.bbands(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${r}, ${r}, IIndicators.MaType.SMA, ${a})[0]`}case"BB_MIDDLE":{let{period:t,dev:r}=(0,w.unpackBollingerPeriod)(e.period);return`indicators.bbands(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${r}, ${r}, IIndicators.MaType.SMA, ${a})[1]`}case"BB_LOWER":{let{period:t,dev:r}=(0,w.unpackBollingerPeriod)(e.period);return`indicators.bbands(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${r}, ${r}, IIndicators.MaType.SMA, ${a})[2]`}case"BB_WIDTH":{let{period:t,dev:r}=(0,w.unpackBollingerPeriod)(e.period),o=`indicators.bbands(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${r}, ${r}, IIndicators.MaType.SMA, ${a})`;return`((${o}[0] - ${o}[2]) / ${o}[1])`}case"KELTNER_UPPER":{let{emaPeriod:t,atrPeriod:r}=(0,w.unpackKeltnerPeriod)(e.period);return`(indicators.ema(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${a}) + ${l.KELTNER_MULTIPLIER} * atrAt(${r}, ${a}))`}case"KELTNER_LOWER":{let{emaPeriod:t,atrPeriod:r}=(0,w.unpackKeltnerPeriod)(e.period);return`(indicators.ema(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${a}) - ${l.KELTNER_MULTIPLIER} * atrAt(${r}, ${a}))`}case"CHAIKIN_VOL":return`chaikinAt(${e.period}, ${a})`;case"HIGHEST":return`indicators.max(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.HIGH, ${e.period}, ${a})`;case"LOWEST":return`indicators.min(instrument, period, OfferSide.BID, IIndicators.AppliedPrice.LOW, ${e.period}, ${a})`;case"ICHIMOKU_TENKAN":return`indicators.ichimoku(instrument, period, OfferSide.BID, ${l.ICHIMOKU_TENKAN_PERIOD}, ${l.ICHIMOKU_KIJUN_PERIOD}, ${l.ICHIMOKU_SENKOU_B_PERIOD}, ${a})[0]`;case"ICHIMOKU_KIJUN":return`indicators.ichimoku(instrument, period, OfferSide.BID, ${l.ICHIMOKU_TENKAN_PERIOD}, ${l.ICHIMOKU_KIJUN_PERIOD}, ${l.ICHIMOKU_SENKOU_B_PERIOD}, ${a})[1]`;case"ICHIMOKU_SENKOU_A":{let e=a+l.ICHIMOKU_DESPLAZAMIENTO;return`((${ew("instrument","period",l.ICHIMOKU_TENKAN_PERIOD,e)} + ${ew("instrument","period",l.ICHIMOKU_KIJUN_PERIOD,e)}) / 2.0)`}case"ICHIMOKU_SENKOU_B":return ew("instrument","period",l.ICHIMOKU_SENKOU_B_PERIOD,a+l.ICHIMOKU_DESPLAZAMIENTO);case"ROC":return`(((getCloseAgo(history, instrument, period, ${a}) - getCloseAgo(history, instrument, period, ${a+e.period})) / getCloseAgo(history, instrument, period, ${a+e.period})) * 100.0)`;default:return`0.0 /* BotFactoryFX: unknown indicator ${e.type} */`}}function tc(e,t,r,o){let i=r.inst,a=r.per,s=o.usados,n=`Filter.WEEKENDS, ${t+1}, refLast(${a}), 0`,d=e=>(s.add("refAt"),`refAt(${e}, ${t})`),h=(e,r)=>(s.add("refAt2"),`refAt(${e}, ${r}, ${t})`),c=(e,r=t)=>(s.add("refPrice"),`refPrice(${i}, ${a}, ${r}, '${e}')`);if((0,u.esPatronDeVela)(e.type)){let r=ts(e.type);return s.add(r),`${r}(${i}, ${a}, ${t})`}switch(e.type){case"CLOSE":return c("C");case"OPEN":return c("O");case"HIGH":return c("H");case"LOW":return c("L");case"PREV_CLOSE":return c("C",t+1);case"RANGE":return`(${c("H")} - ${c("L")})`;case"BODY":return`Math.abs(${c("C")} - ${c("O")})`;case"HOUR":return s.add("refClock"),`refHour(${i}, ${a}, ${t})`;case"DAY_OF_WEEK":return s.add("refClock"),`refDay(${i}, ${a}, ${t})`;case"SESSION_HIGH":case"SESSION_LOW":case"SESSION_OPEN":case"SESSION_CLOSE":{s.add("refSession");let r={SESSION_HIGH:"H",SESSION_LOW:"L",SESSION_OPEN:"O",SESSION_CLOSE:"C"}[e.type];return`refSession(${i}, ${a}, ${t}, '${r}')`}case"SMA":return d(`indicators.sma(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${n})`);case"EMA":return d(`indicators.ema(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${n})`);case"SMMA":return d(`indicators.smma(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${n})`);case"LWMA":return d(`indicators.lwma(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${n})`);case"RSI":return d(`indicators.rsi(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${n})`);case"TRIX":return d(`indicators.trix(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, ${n})`);case"ATR":return s.add("refAtr"),`refAtr(${i}, ${a}, ${e.period}, ${t})`;case"ADX":return d(`indicators.adx(${i}, ${a}, OfferSide.BID, ${e.period}, ${n})`);case"CCI":return d(`indicators.cci(${i}, ${a}, OfferSide.BID, ${e.period}, ${n})`);case"WILLIAMS_R":return d(`indicators.willr(${i}, ${a}, OfferSide.BID, ${e.period}, ${n})`);case"MFI":return d(`indicators.mfi(${i}, ${a}, OfferSide.BID, ${e.period}, ${n})`);case"HIGHEST":return d(`indicators.max(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.HIGH, ${e.period}, ${n})`);case"LOWEST":return d(`indicators.min(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.LOW, ${e.period}, ${n})`);case"PSAR":return d(`indicators.sar(${i}, ${a}, OfferSide.BID, ${l.PSAR_PASO}, ${l.PSAR_MAXIMO}, ${n})`);case"CHAIKIN_VOL":return s.add("refChaikin"),`refChaikin(${i}, ${a}, ${e.period}, ${t})`;case"STDDEV":return d(`indicators.stdDev(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${e.period}, 1, ${n})`);case"STOCH_K":case"STOCH_D":return h(`indicators.stoch(${i}, ${a}, OfferSide.BID, ${e.period}, 1, IIndicators.MaType.SMA, 3, IIndicators.MaType.SMA, ${n})`,+("STOCH_K"!==e.type));case"RVI":return s.add("refRvi"),`refRvi(${i}, ${a}, ${e.period}, ${t})`;case"MACD":case"MACD_SIGNAL":case"MACD_HIST":{let{fast:t,slow:r,signal:o}=(0,w.unpackMacdSignalPeriod)(e.period);return h(`indicators.macd(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${r}, ${o}, ${n})`,{MACD:0,MACD_SIGNAL:1,MACD_HIST:2}[e.type])}case"BB_UPPER":case"BB_MIDDLE":case"BB_LOWER":{let{period:t,dev:r}=(0,w.unpackBollingerPeriod)(e.period);return h(`indicators.bbands(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${t}, ${r}, ${r}, IIndicators.MaType.SMA, ${n})`,{BB_UPPER:0,BB_MIDDLE:1,BB_LOWER:2}[e.type])}case"BB_WIDTH":{let{period:r,dev:o}=(0,w.unpackBollingerPeriod)(e.period);return s.add("refBbWidth"),`refBbWidth(indicators.bbands(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${r}, ${o}, ${o}, IIndicators.MaType.SMA, ${n}), ${t})`}case"KELTNER_UPPER":case"KELTNER_LOWER":{let{emaPeriod:r,atrPeriod:o}=(0,w.unpackKeltnerPeriod)(e.period),h=d(`indicators.ema(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.CLOSE, ${r}, ${n})`);s.add("refAtr");let c=`refAtr(${i}, ${a}, ${o}, ${t})`;return`(${h} ${"KELTNER_UPPER"===e.type?"+":"-"} ${l.KELTNER_MULTIPLIER} * ${c})`}case"ICHIMOKU_TENKAN":case"ICHIMOKU_KIJUN":{let t={ICHIMOKU_TENKAN:0,ICHIMOKU_KIJUN:1}[e.type];return h(`indicators.ichimoku(${i}, ${a}, OfferSide.BID, ${l.ICHIMOKU_TENKAN_PERIOD}, ${l.ICHIMOKU_KIJUN_PERIOD}, ${l.ICHIMOKU_SENKOU_B_PERIOD}, ${n})`,t)}case"ICHIMOKU_SENKOU_A":case"ICHIMOKU_SENKOU_B":{let r=t+l.ICHIMOKU_DESPLAZAMIENTO,o=`Filter.WEEKENDS, ${r+1}, refLast(${a}), 0`,n=e=>(s.add("refAt"),`refAt(${e}, ${r})`),d=e=>`((${n(`indicators.max(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.HIGH, ${e}, ${o})`)} + ${n(`indicators.min(${i}, ${a}, OfferSide.BID, IIndicators.AppliedPrice.LOW, ${e}, ${o})`)}) / 2.0)`;return"ICHIMOKU_SENKOU_B"===e.type?d(l.ICHIMOKU_SENKOU_B_PERIOD):`((${d(l.ICHIMOKU_TENKAN_PERIOD)} + ${d(l.ICHIMOKU_KIJUN_PERIOD)}) / 2.0)`}case"DEMARKER":return s.add("refDeMarker"),`refDeMarker(${i}, ${a}, ${e.period}, ${t})`;case"AO":return s.add("refAo"),`refAo(${i}, ${a}, ${t})`;case"AC":return s.add("refAc"),`refAc(${i}, ${a}, ${t})`;case"ROC":{let r=c("C"),o=c("C",t+e.period);return`(((${r} - ${o}) / ${o}) * 100.0)`}default:return`0.0 /* BotFactoryFX: unknown indicator ${e.type} */`}}let tu={GREATER_THAN:">",LESS_THAN:"<",GREATER_EQUAL:">=",LESS_EQUAL:"<=",EQUAL:"==",CROSS_ABOVE:"CROSS_ABOVE",CROSS_BELOW:"CROSS_BELOW",IS_RISING:"IS_RISING",IS_FALLING:"IS_FALLING",TURNS_UP:"TURNS_UP",TURNS_DOWN:"TURNS_DOWN"};function tf(e,t,r){let o=`    private boolean ${t}(IBar bar, IBar prevBar, IBar prev2Bar) throws JFException`;if(0===e.conditions.length)return`${o} { return false; }`;let i=eB(e,e=>(function(e,t){let r=tu[e.op],o=(r="")=>{var o;return o=e.right,"constant"===o.kind?`(${o.value})`:th(o.ref,r,t)};if("IS_RISING"===r||"IS_FALLING"===r)return`(${((e,r="")=>th(e,r,t))(e.left)} ${"IS_RISING"===r?">":"<"} ${((e,r="")=>th(e,r,t))(e.left,"_prev")})`;if("TURNS_UP"===r||"TURNS_DOWN"===r){let o=((e,r="")=>th(e,r,t))(e.left),i=((e,r="")=>th(e,r,t))(e.left,"_prev"),a=((e,r="")=>th(e,r,t))(e.left,"_prev2");return"TURNS_UP"===r?`(${i} <= ${a} && ${o} > ${i})`:`(${i} >= ${a} && ${o} < ${i})`}return"CROSS_ABOVE"===r?`(${((e,r="")=>th(e,r,t))(e.left,"_prev")} <= ${o("_prev")} && ${((e,r="")=>th(e,r,t))(e.left)} > ${o()})`:"CROSS_BELOW"===r?`(${((e,r="")=>th(e,r,t))(e.left,"_prev")} >= ${o("_prev")} && ${((e,r="")=>th(e,r,t))(e.left)} < ${o()})`:"EQUAL"===e.op?`(Math.abs(${((e,r="")=>th(e,r,t))(e.left)} - ${o()}) < 1e-9)`:`(${((e,r="")=>th(e,r,t))(e.left)} ${r} ${o()})`})(e,r));return`${o} {
        return ${i};
    }`}function tp(e){return`"${e.replace(/[\\"]/g,e=>`\\${e}`).replace(/[^\x20-\x7e]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}"`}function tb(e){return e.replace(/\*\//g,"*\\/")}function tm(e,t,r,o=76){let i=[],a=t,s=!0;for(let t of tb(e).split(/\s+/).filter(Boolean))!s&&a.length+1+t.length>o&&(i.push(a),a=r,s=!0),a+=(s?"":" ")+t,s=!1;return i.push(a),i}function tg(e){let t=e.entry;return t&&"MARKET"!==t.kind?{tipo:"STOP"===t.kind?"STOP":"LIMIT",offsetPips:t.offsetPips,expiryBars:t.expiryBars}:{tipo:"MARKET"}}function ty(e){let t=e.mm.maxBarsInTrade??0,r=e.mm.maxMinutesInTrade??0,o=e.mm.closeAtHourUtc??null,i=e9(e.mm.closeOnFridayHourUtc);return t>0||r>0||null!==o||null!==i?{velas:t,minutos:r,hora:o,viernes:i}:null}function t_(e){let t=e7(e),r=null!==ty(e);return t||r?`
    /** Whether the signal of this bar may open a trade: ${[t?"the bar starts within the trading hours, on its UTC clock":"",r?"the bar that starts now is not in the closing window (bfxInClosingWindow)":""].filter(Boolean).join(", and ")}. */
    private boolean clockAllowsNewTrades(IBar bar) throws JFException {${t?`
        Calendar cal = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
        cal.setTimeInMillis(bar.getTime());
        int hour = cal.get(Calendar.HOUR_OF_DAY);
        if (tradeFromHourUtc >= 0 && tradeToHourUtc >= 0 && tradeFromHourUtc != tradeToHourUtc
                && !(tradeFromHourUtc < tradeToHourUtc
                     ? (hour >= tradeFromHourUtc && hour < tradeToHourUtc)
                     : (hour >= tradeFromHourUtc || hour < tradeToHourUtc))) return false;`:""}${r?`
        if (bfxInClosingWindow(bar)) return false;`:""}
        return true;
    }
`:""}function tw(e){return"FIXED_LOT"===e.sizing?"FIXED_LOT":"RISK_PERCENT"===e.sizing?"RISK_PERCENT":"KELLY"}let tk=n.DEFAULT_LEVERAGE;function tS(e,t){let r=e=>"number"==typeof e&&Number.isFinite(e)&&e>0,o=t&&r(t.pipSize)&&r(t.unitsPerLot)&&("quote"===t.accountSide||"base"===t.accountSide),i=o?t:(0,s.looksLikeCurrencyPair)(e.symbol)?(0,s.inferInstrument)(e.symbol,0):null;if(!i)return null;let a=t?.maxLeverage;return{pip:i.pipSize,unidades:i.unitsPerLot,dolarBase:"base"===i.accountSide,apalancamiento:o&&r(a)&&a<tk?a:tk}}function tT(e){return String(e)}function t$(e){let t=e.name.replace(/[^a-zA-Z0-9]/g,"")||"BotFactoryFXStrategy";return`${/^[0-9]/.test(t)?"S":""}${t}_EA`}let tE=new Set(["AUDJPY","AUDCAD","AUDCHF","AUDNZD","AUDSGD","AUDUSD","CADCHF","CADHKD","CADJPY","CHFJPY","CHFPLN","CHFSGD","EURAUD","EURBRL","EURCAD","EURCHF","EURCZK","EURDKK","EURGBP","EURHKD","EURHUF","EURJPY","EURMXN","EURNOK","EURNZD","EURPLN","EURRUB","EURSEK","EURSGD","EURTHB","EURTRY","EURUSD","EURZAR","GBPAUD","GBPCAD","GBPCHF","GBPJPY","GBPNZD","GBPUSD","HKDJPY","HUFJPY","MXNJPY","NZDCAD","NZDCHF","NZDJPY","NZDSGD","NZDUSD","SGDJPY","USDBRL","USDCAD","USDCHF","USDCNH","USDCZK","USDDKK","USDHKD","USDHUF","USDILS","USDJPY","USDAED","USDSAR","USDMXN","USDNOK","USDPLN","USDRON","USDRUB","USDSEK","USDSGD","USDTHB","USDTRY","USDZAR","ZARJPY","TRYJPY","XAGUSD","XAUUSD","BTCUSD","ETHUSD"]);function tv(e){let t=e.trim(),r=t.toUpperCase().replace(/\//g,"");if(tE.has(r))return{expr:`Instrument.${r}`,constante:!0};let o=/^[A-Za-z]{6}$/.test(t)?`${t.slice(0,3).toUpperCase()}/${t.slice(3).toUpperCase()}`:t;return{expr:`Instrument.fromString(${tp(o)})`,constante:!1}}function tx(e){let t={M1:"ONE_MIN",M5:"FIVE_MINS",M15:"FIFTEEN_MINS",M30:"THIRTY_MINS",H1:"ONE_HOUR",H4:"FOUR_HOURS",D1:"DAILY",W1:"WEEKLY",MN:"MONTHLY"};if(t[e])return`Period.${t[e]}`;let r=/^H(2|3|6|8|12)$/.exec(e);return r?`Period.createCustomPeriod(Unit.Hour, ${r[1]})`:null}function tI(e,t){var r;return null===tx(e.timeframe)?{reason:"The JForex export covers the fourteen standard timeframes, from M1 to MN, and this strategy trades on another one. Swapping it for the nearest would give a robot deciding on bars that were never measured.",detail:e.timeframe}:"FIXED_LOT"===tw(e)||(0,s.looksLikeCurrencyPair)(e.symbol)?(r=e.symbol,(0,s.looksLikeCurrencyPair)(r)||tv(r).constante)?void 0!==t&&null===tS(e,t)?{reason:tA,detail:e.symbol}:null:{reason:tP,detail:e.symbol}:{reason:tO,detail:e.symbol}}let tO="The JForex export sizes trades by risk or by Kelly only on currency pairs. On any other market the backtest's lot is a contract size this file cannot know, so it would trade a size nobody measured. Switch the strategy to a fixed lot to export it.",tP="The JForex export trades currency pairs, gold, silver, bitcoin and ether, which JForex counts in units of what is bought, as the backtest counts its lots. It asks for any other market by name and counts it in contracts of a size this file cannot know, so the robot would trade a size nobody measured.",tA="The JForex export needs the pip and the lot size the backtest measured this market with, and they did not come with the strategy: outside currency pairs they cannot be told from the symbol. Load the data the strategy was measured on and export it again.",tB={principalDiaria:!1,series:new Map},tL={D1:"1D",W1:"1W",MN:"1M"};function tN(e,t){return void 0!==tL[e]||null!==t&&t>=1440}function tM(e){return e.replace(/[\r\n]+/g," ").replace(/"/g,"'").replace(/\\/g,"/")}function tD(e,t){let r=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,"");return""!==r(e)&&r(e)===r(t)}let tC={SESSION_HIGH:"high",SESSION_LOW:"low",SESSION_OPEN:"open",SESSION_CLOSE:"close"};function tR(e,r){let o=`i${e.type.replace(/[^A-Za-z0-9]/g,"")}${(0,t.periodoQueSeLee)(e.type,e.period)}`;return r&&tC[e.type]?`${o}PrevBar`:o}function tF(e){return void 0===e.seriesId||"primary"===e.seriesId}function tU(e,t){if(tF(e))return null;let r=t.series.get(e.seriesId);if(!r)throw new k.ErrorConPlantilla('Pine: the series "{series}" is not resolved',{series:String(e.seriesId)});return r}function tH(e,t){let r=tU(e,t);return tR(e,r?tN(r.serie.timeframe,r.serie.minutes):t.principalDiaria)}let tW={precio:(e,t)=>0===t?e:`${e}[${t}]`,abs:e=>`math.abs(${e})`,max:(e,t)=>`math.max(${e}, ${t})`,min:(e,t)=>`math.min(${e}, ${t})`,y:"and",o:"or"};function tK(e){return`ta.sma(ta.tr(true), ${e})`}function tX(e){return"ATR"===e.mm.trailingStopMode&&e.mm.trailingStopAtrMultiplier>0}function tj(e,t,r){let o=r??e.barsAgo;if("CUSTOM"===e.type)return es(ea({...e,barsAgo:o},e=>tj(e,t),`na  // custom formula "${e.label??""}" could not be read`),"pine").replace(/(?<![\w.])\d+(?:\.\d+)?e[-+]?\d+/g,e=>tV(Number(e)));let i=tH(e,t),a=tU(e,t);if(!a)return o>0?`${i}[${o}]`:i;let s=a.lecturas.get(i)??new Set;return s.add(o),a.lecturas.set(i,s),`${a.ident}_${i}_${o}`}function tq(e,t,r){return"constant"===e.kind?tV(e.value):tj(e.ref,t,r)}function tV(e){let t=String(e),r=/^(-?)(\d+)(?:\.(\d+))?e([-+]\d+)$/.exec(t);if(!r)return t;let[,o,i,a="",s]=r,n=i+a,l=i.length+Number(s);return l<=0?`${o}0.${"0".repeat(-l)}${n}`:l>=n.length?`${o}${n}${"0".repeat(l-n.length)}.0`:`${o}${n.slice(0,l)}.${n.slice(l)}`}let tz={GREATER_THAN:">",LESS_THAN:"<",GREATER_EQUAL:">=",LESS_EQUAL:"<=",EQUAL:"EQUAL",CROSS_ABOVE:"CROSS_ABOVE",CROSS_BELOW:"CROSS_BELOW",IS_RISING:"IS_RISING",IS_FALLING:"IS_FALLING",TURNS_UP:"TURNS_UP",TURNS_DOWN:"TURNS_DOWN"};function tG(e,t=tB){let r=tz[e.op];if("IS_RISING"===r||"IS_FALLING"===r){let o=tj(e.left,t),i=tj(e.left,t,e.left.barsAgo+1);return`(${o} ${"IS_RISING"===r?">":"<"} ${i})`}if("TURNS_UP"===r||"TURNS_DOWN"===r){let o=tj(e.left,t),i=tj(e.left,t,e.left.barsAgo+1),a=tj(e.left,t,e.left.barsAgo+2);return"TURNS_UP"===r?`(${i} <= ${a} and ${o} > ${i})`:`(${i} >= ${a} and ${o} < ${i})`}if("CROSS_ABOVE"===r||"CROSS_BELOW"===r){let o=tj(e.left,t,e.left.barsAgo+1),i="indicator"===e.right.kind?tq(e.right,t,e.right.ref.barsAgo+1):tq(e.right,t),a=tj(e.left,t),s=tq(e.right,t);return"CROSS_ABOVE"===r?`(${o} <= ${i} and ${a} > ${s})`:`(${o} >= ${i} and ${a} < ${s})`}let o=tj(e.left,t),i=tq(e.right,t);if("EQUAL"===e.op){let e=i.startsWith("-")?`(${i})`:i;return`(math.abs(${o} - ${e}) < 1.0e-9)`}return`(${o} ${r} ${i})`}function tY(e,t=tB){if(0===e.conditions.length)return"false";let r=(e,t)=>"OR"===e?t.join(" or "):"NONE"===e?t.map(e=>`not ${e}`).join(" and "):t.join(" and ");return r(e.op,(0,i.escribirPiezas)(e,e=>e.negated?`(not ${tG(e,t)})`:tG(e,t),(e,t)=>`(${r(e,t)})`))}function tJ(e,t,r,o=78){let i=[],a="";for(let s of e.split(/\s+/).filter(Boolean)){let e=0===i.length?t:r;a&&e.length+a.length+1+s.length>o?(i.push(e+a),a=s):a=a?`${a} ${s}`:s}return a&&i.push((0===i.length?t:r)+a),i}function tQ(e,r){let o,i=(0,b.impedimentoDeReferencias)(e,r);if(i)return i;let s=function(e){let r=new Set,o=e=>{let o=tF(e)?"":`${tM(e.seriesId)} \xb7 `,i=`${o}${"CUSTOM"===e.type?"CUSTOM":eW(e)}`;!Number.isInteger(e.barsAgo)||e.barsAgo<0?r.add(`${i}[${e.barsAgo}]`):(0,t.periodIsBarCount)(e.type)&&!(Number.isInteger(e.period)&&e.period>=1)&&r.add(i)};for(let r of(0,c.bloquesQueLee)(e))for(let e of r.conditions)o(e.left),"indicator"!==e.right.kind||(0,t.isUnaryOperator)(e.op)||o(e.right.ref);return[...r]}(e);if(s.length>0)return{reason:p.NUMEROS_IMPOSIBLES,detail:s.join(", ")};let n="MARKET"!==(o=t1(e)).tipo&&o.distancia<0?{reason:"The entry order in this strategy is set at a negative distance, on the wrong side of the price. That is not an order that waits: on the next bar it is already passed, and the backtest fills it at that bar's open, as a market entry. Set a distance of zero or more in the builder, or enter at the market, and export again.",detail:`${tV(o.distancia)} pips`}:null;if(n)return n;let d=function(e){let r=new Set;for(let o of[e.entryLong,e.entryShort,e.exit])for(let e of o.conditions)for(let o of"indicator"!==e.right.kind||(0,t.isUnaryOperator)(e.op)?[e.left]:[e.left,e.right.ref]){if("CUSTOM"!==o.type)continue;let e=o.expression??"",t=(0,a.parseCached)(e);t.ok||r.add(`\xab${e}\xbb — ${t.error}`)}return[...r]}(e);if(d.length>0)return{reason:tZ,detail:d.join("; ")};let h=new Set,f=new Map,m=[];for(let t of(0,b.seriesQueLee)(e,r)){let r=function(e){if(tL[e.timeframe])return tL[e.timeframe];let t=(0,_.minutesForCode)(e.timeframe);return null!==t?t<1440?String(t):null:Number.isInteger(e.minutes)&&e.minutes>=1&&e.minutes<1440?String(e.minutes):null}(t);if(null===r||!V.pine(t)){m.push(t);continue}f.set(t.id,{serie:t,ident:function(e,t){let r=e.replace(/[^A-Za-z0-9]+/g,"_").replace(/^_+|_+$/g,"");/^[A-Za-z]/.test(r)||(r=`s${r}`);let o=r;for(let e=2;t.has(o);e++)o=`${r}x${e}`;return t.add(o),o}(t.id,h),tf:r,mismoSimbolo:tD(t.symbol,e.symbol),lecturas:new Map})}if(m.length>0)return{reason:b.SIN_ESA_TEMPORALIDAD,detail:m.map(b.detalleDeTemporalidad).join(", ")};let g={principalDiaria:tN(e.timeframe,(0,_.minutesForCode)(e.timeframe)),series:f},y=tY(e.entryLong,g),k=tY(e.entryShort,g),S=tY(e.exit,g),T=function(e,r=tB){let o=new Map,i=e=>{if("CUSTOM"===e.type){for(let t of en(e))i({...t,barsAgo:0});return}let t=tH(e,r);if(o.has(t))return;let a=tU(e,r),{code:s,rebuilt:n}=function(e,t,r=!1){let o=e.period;if((0,u.esPatronDeVela)(e.type))return{code:`${t} = ${(0,u.expresionDePatron)(e.type,tW)} ? 1 : 0`};let i=tC[e.type];if(i)return r?{code:`${t} = ${i}[1]`}:{code:`${t}Calc() =>
    var float prevDay = na
    var float thisDay = na
    if not na(time[1]) and math.floor(time / 86400000) != math.floor(time[1] / 86400000)
        prevDay := thisDay
        thisDay := na
    thisDay := ${({high:"na(thisDay) ? high : math.max(thisDay, high)",low:"na(thisDay) ? low : math.min(thisDay, low)",open:"na(thisDay) ? open : thisDay",close:"close"})[i]}
    prevDay
${t} = ${t}Calc()`};switch(e.type){case"CLOSE":return{code:`${t} = close`};case"OPEN":return{code:`${t} = open`};case"HIGH":return{code:`${t} = high`};case"LOW":return{code:`${t} = low`};case"PREV_CLOSE":return{code:`${t} = close[1]`};case"RANGE":return{code:`${t} = high - low`};case"HOUR":return{code:`${t} = hour(time, "UTC")`};case"DAY_OF_WEEK":return{code:`${t} = (dayofweek(time, "UTC") + 5) % 7 + 1`};case"BODY":return{code:`${t} = math.abs(close - open)`};case"SMA":return{code:`${t} = ta.sma(close, ${o})`};case"EMA":return{code:`${t} = ta.ema(close, ${o})`};case"SMMA":return{code:`${t} = ta.rma(close, ${o})`};case"LWMA":return{code:`${t} = ta.wma(close, ${o})`};case"ADX":return{code:`${t}Calc() =>
    [diPlus, diMinus, adx] = ta.dmi(${o}, ${o})
    adx
${t} = ${t}Calc()`};case"PSAR":return{rebuilt:!0,code:`${t}Calc() =>
    var bool  up  = false
    var float sar = na
    var float ep  = na
    var float af  = na
    if bar_index == 1
        up  := close >= close[1]
        sar := up ? low[1] : high[1]
        ep  := up ? high : low
        af  := ${l.PSAR_PASO}
    else if bar_index > 1
        sar := sar + af * (ep - sar)
        if up
            sar := math.min(sar, low[1], low[2])
            if low < sar
                up  := false
                sar := ep
                ep  := low
                af  := ${l.PSAR_PASO}
            else if high > ep
                ep := high
                af := math.min(af + ${l.PSAR_PASO}, ${l.PSAR_MAXIMO})
        else
            sar := math.max(sar, high[1], high[2])
            if high > sar
                up  := true
                sar := ep
                ep  := high
                af  := ${l.PSAR_PASO}
            else if low < ep
                ep := low
                af := math.min(af + ${l.PSAR_PASO}, ${l.PSAR_MAXIMO})
    sar
${t} = ${t}Calc()`};case"ICHIMOKU_TENKAN":return{code:`${t} = math.avg(ta.highest(high, 9), ta.lowest(low, 9))`};case"ICHIMOKU_KIJUN":return{code:`${t} = math.avg(ta.highest(high, 26), ta.lowest(low, 26))`};case"ICHIMOKU_SENKOU_A":return{rebuilt:!0,code:`${t}Hoy = math.avg(math.avg(ta.highest(high, 9), ta.lowest(low, 9)), math.avg(ta.highest(high, 26), ta.lowest(low, 26)))
${t} = ${t}Hoy[${l.ICHIMOKU_DESPLAZAMIENTO}]`};case"ICHIMOKU_SENKOU_B":return{rebuilt:!0,code:`${t}Hoy = math.avg(ta.highest(high, 52), ta.lowest(low, 52))
${t} = ${t}Hoy[${l.ICHIMOKU_DESPLAZAMIENTO}]`};case"RSI":return{code:`${t} = ta.rsi(close, ${o})`};case"HIGHEST":return{code:`${t} = ta.highest(high, ${o})`};case"LOWEST":return{code:`${t} = ta.lowest(low, ${o})`};case"STOCH_K":return{rebuilt:!0,code:`${t}Hi = ta.highest(high, ${o})
${t}Lo = ta.lowest(low, ${o})
${t} = bar_index < ${o} ? na : ${t}Hi - ${t}Lo == 0 ? 50.0 : (close - ${t}Lo) / (${t}Hi - ${t}Lo) * 100`};case"STOCH_D":return{rebuilt:!0,code:`${t}Hi = ta.highest(high, ${o})
${t}Lo = ta.lowest(low, ${o})
${t}K = bar_index < ${o} ? na : ${t}Hi - ${t}Lo == 0 ? 50.0 : (close - ${t}Lo) / (${t}Hi - ${t}Lo) * 100
${t} = (${t}K + ${t}K[1] + ${t}K[2]) / 3`};case"CCI":return{code:`${t} = ta.cci(hlc3, ${o})`};case"WILLIAMS_R":return{rebuilt:!0,code:`${t}Hi = ta.highest(high, ${o})
${t}Lo = ta.lowest(low, ${o})
${t} = ${t}Hi - ${t}Lo == 0 ? -50.0 : (${t}Hi - close) / (${t}Hi - ${t}Lo) * -100`};case"MFI":return{rebuilt:!0,code:`${t}Tp = hlc3
${t}Up = math.sum(${t}Tp > ${t}Tp[1] ? ${t}Tp * volume : 0.0, ${o})
${t}Down = math.sum(${t}Tp < ${t}Tp[1] ? ${t}Tp * volume : 0.0, ${o})
${t} = bar_index < ${o} ? na : ${t}Down == 0 ? 100.0 : ${t}Up == 0 ? 0.0 : 100 - 100 / (1 + ${t}Up / ${t}Down)`};case"DEMARKER":return{rebuilt:!0,code:`${t}DeMax = math.sum(math.max(high - high[1], 0), ${o})
${t}DeMin = math.sum(math.max(low[1] - low, 0), ${o})
${t} = ${t}DeMax + ${t}DeMin == 0 ? 0.5 : ${t}DeMax / (${t}DeMax + ${t}DeMin)`};case"RVI":return{rebuilt:!0,code:`${t}Cuerpo = (close - open) + 2 * (close[1] - open[1]) + 2 * (close[2] - open[2]) + (close[3] - open[3])
${t}Rango = (high - low) + 2 * (high[1] - low[1]) + 2 * (high[2] - low[2]) + (high[3] - low[3])
${t}Num = math.sum(${t}Cuerpo, ${o})
${t}Den = math.sum(${t}Rango, ${o})
${t} = ${t}Den == 0 ? 0.0 : ${t}Num / ${t}Den`};case"ROC":return{code:`${t} = ta.roc(close, ${o})`};case"MACD":{let{fast:e,slow:r}=(0,w.unpackMacdPeriod)(o);return{code:`${t} = ta.ema(close, ${e}) - ta.ema(close, ${r})`}}case"MACD_SIGNAL":{let{fast:e,slow:r,signal:i}=(0,w.unpackMacdSignalPeriod)(o);return{code:`${t}Line = ta.ema(close, ${e}) - ta.ema(close, ${r})
${t} = ta.ema(${t}Line, ${i})`}}case"MACD_HIST":{let{fast:e,slow:r,signal:i}=(0,w.unpackMacdSignalPeriod)(o);return{code:`${t}Line = ta.ema(close, ${e}) - ta.ema(close, ${r})
${t} = ${t}Line - ta.ema(${t}Line, ${i})`}}case"AO":return{code:`${t} = ta.sma(hl2, 5) - ta.sma(hl2, 34)`};case"AC":return{code:`${t}Ao = ta.sma(hl2, 5) - ta.sma(hl2, 34)
${t} = ${t}Ao - ta.sma(${t}Ao, 5)`};case"TRIX":return{rebuilt:!0,code:`${t} = ta.roc(ta.ema(ta.ema(ta.ema(close, ${o}), ${o}), ${o}), 1)`};case"ATR":return{code:`${t} = ${tK(o)}`};case"STDDEV":return{code:`${t} = ta.stdev(close, ${o})`};case"BB_UPPER":{let{period:e,dev:r}=(0,w.unpackBollingerPeriod)(o);return{code:`${t} = ta.sma(close, ${e}) + ${r} * ta.stdev(close, ${e})`}}case"BB_MIDDLE":{let{period:e}=(0,w.unpackBollingerPeriod)(o);return{code:`${t} = ta.sma(close, ${e})`}}case"BB_LOWER":{let{period:e,dev:r}=(0,w.unpackBollingerPeriod)(o);return{code:`${t} = ta.sma(close, ${e}) - ${r} * ta.stdev(close, ${e})`}}case"BB_WIDTH":{let{period:e,dev:r}=(0,w.unpackBollingerPeriod)(o);return{code:`${t}Basis = ta.sma(close, ${e})
${t}Dev = ${r} * ta.stdev(close, ${e})
${t} = ${t}Basis == 0 ? 0.0 : (2 * ${t}Dev) / ${t}Basis`}}case"KELTNER_UPPER":{let{emaPeriod:e,atrPeriod:r}=(0,w.unpackKeltnerPeriod)(o);return{code:`${t} = ta.ema(close, ${e}) + ${l.KELTNER_MULTIPLIER} * ${tK(r)}`}}case"KELTNER_LOWER":{let{emaPeriod:e,atrPeriod:r}=(0,w.unpackKeltnerPeriod)(o);return{code:`${t} = ta.ema(close, ${e}) - ${l.KELTNER_MULTIPLIER} * ${tK(r)}`}}case"CHAIKIN_VOL":return{rebuilt:!0,code:`${t}Calc() =>
    float alpha = 2.0 / ${o+1}
    float sum = 0.0
    for j = 0 to ${o-1}
        sum := sum + (high[${o+9} - j] - low[${o+9} - j])
    float seed = sum / ${o}
    float ema = seed
    for j = 0 to 9
        ema := (high[9 - j] - low[9 - j]) * alpha + ema * (1 - alpha)
    bar_index < ${o+10} or seed == 0 ? na : (ema - seed) / seed * 100
${t} = ${t}Calc()`};default:return{code:`float ${t} = na  // BotFactoryFX: unknown indicator ${tM(e.type)}. The backtest had no value for it either: every comparison with it is false, here as there.`}}}(e,t,a?tN(a.serie.timeframe,a.serie.minutes):r.principalDiaria);o.set(t,{key:t,varName:t,declaration:s,rebuilt:n})};for(let r of(0,c.bloquesQueLee)(e))for(let e of r.conditions)i(e.left),"indicator"!==e.right.kind||(0,t.isUnaryOperator)(e.op)||i(e.right.ref);return tX(e)&&i({type:"ATR",period:e.mm.trailingStopAtrPeriod,barsAgo:0}),[...o.values()]}(e,g),$=function(e,t){let r=t=>e.some(e=>e.varName===t&&e.declaration.includes("request.")),o=e.filter(e=>e.declaration.includes("request.")).length,i=o,a=[],s=[];for(let{serie:e,ident:n,tf:l,mismoSimbolo:d,lecturas:h}of t.series.values()){if(0===h.size)continue;let t=tM(e.id),c=tM(e.symbol),u="syminfo.tickerid",f=[`// ${t}: ${c} ${e.timeframe} in BotFactoryFX${d?" (the chart's own symbol)":""}`];if(!d){let r=c.replace(/[\s/]/g,"");a.push(`${n}Symbol = input.symbol("${r}", "${t}: ${c} ${e.timeframe} in BotFactoryFX", group = "Reference series")`),u=`${n}Ticker`,f.push(`${u} = str.contains(${n}Symbol, ":") ? ${n}Symbol : syminfo.prefix + ":" + ${n}Symbol`)}let p=[],b=[],m=[];for(let[e,t]of h){for(let r of[...new Set([...t].flatMap(e=>[e,e+1]))].sort((e,t)=>e-t))p.push(`${n}_${e}_raw${r}`),b.push(0===r?e:`${e}[${r}]`);for(let r of[...t].sort((e,t)=>e-t))m.push(`${n}_${e}_${r} = ${n}Closed ? ${n}_${e}_raw${r} : ${n}_${e}_raw${r+1}`);r(e)&&(o+=1,i+=1)}p.push(`${n}CloseTime`),b.push("time_close"),o+=1,i+=p.length,f.push(`[${p.join(", ")}] = request.security(${u}, "${l}", [${b.join(", ")}], lookahead = barmerge.lookahead_off)`,`${n}Closed = barstate.isconfirmed and ${n}CloseTime <= time_close`,...m),s.push(f.join("\n"))}return{entradas:a,codigo:s.join("\n\n"),peticiones:o,elementos:i}}(T,g);return $.peticiones>40||$.elementos>127?{reason:t0,detail:`${$.peticiones} of 40 requests, ${$.elementos} of 127 values`}:{ctx:g,indicators:T,longRule:y,shortRule:k,exitRule:S,bloque:$}}let tZ="A formula of your own will not parse. Fix it in the builder and export again.",t0="This strategy reads more from its reference series than one TradingView script is allowed to ask for. Remove some of the conditions that read them and export again.";function t1(e){let r=e.entry??t.DEFAULT_ENTRY_ORDER;return{tipo:"MARKET"===r.kind?"MARKET":"STOP"===r.kind?"STOP":"LIMIT",distancia:r.offsetPips,caducidad:Math.max(0,r.expiryBars)}}function t2(e){let t=e.mm;return{velas:(t.maxBarsInTrade??0)>0?t.maxBarsInTrade:null,minutos:(t.maxMinutesInTrade??0)>0?t.maxMinutesInTrade:null,hora:e9(t.closeAtHourUtc),viernes:e9(t.closeOnFridayHourUtc)}}function t3(e){let t=e.mm.maxTradesPerDay??0,r=e.mm.maxDailyLossPct??0;return{operaciones:t>0?t:null,perdida:r>0?r:null}}function t6(e){return"FIXED_LOT"===e.sizing?"FIXED_LOT":"RISK_PERCENT"===e.sizing?"RISK_PERCENT":"KELLY"}let t4=eN("No commission, slippage, spread, funding or swap is set here: the export does not carry the costs the backtest was measured with, so any figure would be made up. If that backtest charged costs, each trade there entered a spread worse than the price it filled at, with its stop and target moved by the same spread, and paid commission, and slippage on its stops; and on a perpetual it paid or collected funding for every hour it was open: at a positive rate longs pay it and shorts collect it; and on a history read from MetaTrader it paid or collected the overnight swap for every night it crossed. Here every trade is on the chart's own prices, with none of that, so the results differ from the backtest's by those costs: better by what it paid, worse by the funding or swap it collected. Setting Commission and Slippage in the script's Properties to what your broker charges brings the totals closer, not the trades: TradingView quotes one price, so no setting moves the levels by a spread, its slippage also moves market orders, which the backtest fills at the next bar's open with none, and it has no setting for funding or for swap.","// ","// ",78).join("\n");var t5=e.i(72550);let t9=new Set(Object.keys(t.INDICATOR_LABELS)),t8=new Set(Object.keys(t.OPERATOR_LABELS));function t7(e){return"object"==typeof e&&null!==e&&!Array.isArray(e)}function re(e,t){if(!t7(e))return(0,r.conHuecos)((0,o.t)("{place}: not an indicator."),{place:t});let i=e.type;if("string"!=typeof i)return(0,r.conHuecos)((0,o.t)("{place}: its type is missing."),{place:t});if(!t9.has(i))return(0,r.conHuecos)((0,o.t)('{place}: this program does not know the indicator "{type}". The file comes from a version with indicators this one does not have.'),{place:t,type:i});if("CUSTOM"===i){let i=e.expression;if("string"!=typeof i||""===i.trim())return(0,r.conHuecos)((0,o.t)("{place}: it is a formula of its own and it comes empty."),{place:t});if(!(0,a.parseCached)(i).ok)return(0,r.conHuecos)((0,o.t)('{place}: the formula "{formula}" cannot be read.'),{place:t,formula:i})}return"number"==typeof e.period&&Number.isFinite(e.period)?"number"!=typeof e.barsAgo||!Number.isFinite(e.barsAgo)||e.barsAgo<0?(0,r.conHuecos)((0,o.t)('{place}: "bars ago" is not a valid number.'),{place:t}):null:(0,r.conHuecos)((0,o.t)("{place}: the period is not a number."),{place:t})}let rt=new Set(["FIXED_LOT","RISK_PERCENT","KELLY"]),rr=new Set(["FIXED_PIPS","ATR"]),ro=new Set(["MARKET","STOP","LIMIT"]);function ri(e){return"number"==typeof e&&Number.isFinite(e)}function ra(e){let r=new Set,o=e.groups?.filter((e,t,r)=>r.findIndex(t=>t.id===e.id)===t).map(({id:e,op:t})=>({id:e,op:t}));return(0,i.enOrden)({op:e.op,...o?{groups:o}:{},conditions:e.conditions.map(e=>{let o="string"==typeof e.id&&e.id&&!r.has(e.id)?e.id:(0,t.newId)();r.add(o);let{negated:i,group:a,...s}=e;return{...s,id:o,left:{...e.left},...i?{negated:i}:{},...null!=a?{group:a}:{}}})})}function rs(e){let i;try{i=JSON.parse(e)}catch{return{ok:!1,motivo:(0,o.t)("This is not a JSON file.")}}if(!t7(i))return{ok:!1,motivo:(0,o.t)("This is not a JSON file.")};if("botfactoryfx.estrategia"!==i.formato)return{ok:!1,motivo:(0,o.t)('This JSON is not a BotFactoryFX strategy. The right file starts with "formato": "botfactoryfx.estrategia".')};let a=i.version;if("number"!=typeof a)return{ok:!1,motivo:(0,o.t)("The file does not say which version of the format it is.")};if(a>Z)return{ok:!1,motivo:(0,r.conHuecos)((0,o.t)("The file is format {version} and this program understands up to {max}. It was written by a newer version of BotFactoryFX."),{version:a,max:Z})};let s=i.estrategia;if(!t7(s))return{ok:!1,motivo:(0,o.t)("The file carries no strategy inside.")};for(let[e,t]of[["entryLong","The long entry"],["entryShort","The short entry"],["exit","The exit"]]){let i=function(e,t){if(!t7(e))return(0,r.conHuecos)((0,o.t)("{place}: missing."),{place:t});if(!Array.isArray(e.conditions))return(0,r.conHuecos)((0,o.t)("{place}: it has no list of conditions."),{place:t});if("AND"!==e.op&&"OR"!==e.op&&"NONE"!==e.op)return(0,r.conHuecos)((0,o.t)('{place}: "{op}" is not a way of combining conditions.'),{place:t,op:String(e.op)});if(null!=e.groups&&!(Array.isArray(e.groups)&&e.groups.every(e=>t7(e)&&"string"==typeof e.id&&""!==e.id&&("AND"===e.op||"OR"===e.op||"NONE"===e.op))))return(0,r.conHuecos)((0,o.t)("{place}: its groups are not written as this program writes them."),{place:t});for(let i=0;i<e.conditions.length;i++){let a=function(e,t){if(!t7(e))return(0,r.conHuecos)((0,o.t)("{place}: not a condition."),{place:t});let i=re(e.left,(0,r.conHuecos)((0,o.t)("{place}, left side"),{place:t}));if(i)return i;if("string"!=typeof e.op||!t8.has(e.op))return(0,r.conHuecos)((0,o.t)('{place}: the operator "{op}" does not exist in this program.'),{place:t,op:String(e.op)});let a=e.right;if(!t7(a))return(0,r.conHuecos)((0,o.t)("{place}: the right side is missing."),{place:t});if("constant"===a.kind){if("number"!=typeof a.value||!Number.isFinite(a.value))return(0,r.conHuecos)((0,o.t)("{place}: the number on the right is not a number."),{place:t})}else{if("indicator"!==a.kind)return(0,r.conHuecos)((0,o.t)("{place}: the right side is neither a number nor an indicator."),{place:t});let e=re(a.ref,(0,r.conHuecos)((0,o.t)("{place}, right side"),{place:t}));if(e)return e}return null!=e.negated&&"boolean"!=typeof e.negated||null!=e.group&&"string"!=typeof e.group?(0,r.conHuecos)((0,o.t)("{place}: its group or its “not” is not written as this program writes it."),{place:t}):null}(e.conditions[i],(0,r.conHuecos)((0,o.t)("{place}, condition {n}"),{place:t,n:i+1}));if(a)return a}return null}(s[e],(0,o.t)(t,"json field"));if(i)return{ok:!1,motivo:i}}let n=(0,t.defaultStrategy)(),l={...n,...s,id:(0,t.newId)(),entryLong:ra(s.entryLong),entryShort:ra(s.entryShort),exit:ra(s.exit),risk:{...n.risk,...t7(s.risk)?s.risk:{}},mm:{...t.DEFAULT_ADVANCED_MM,...t7(s.mm)?s.mm:{}},createdAt:"string"==typeof s.createdAt?s.createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()},d=function(e){if("string"!=typeof e.symbol)return(0,o.t)("The symbol is not text.");if("string"!=typeof e.timeframe)return(0,o.t)("The timeframe is not text.");if("string"!=typeof e.name)return(0,o.t)("The name is not text.");for(let[t,i]of[["The lot size",e.lotSize],["The starting balance",e.startingBalance],["The stop",e.risk?.stopLossPips],["The target",e.risk?.takeProfitPips],["The risk per trade",e.risk?.riskPerTradePct],["The maximum open positions",e.risk?.maxOpenPositions],["The trailing in pips",e.mm?.trailingStopPips],["The period of the trailing's ATR",e.mm?.trailingStopAtrPeriod],["The multiplier of the trailing's ATR",e.mm?.trailingStopAtrMultiplier],["The break-even",e.mm?.breakEvenPips],["The maximum daily loss",e.mm?.maxDailyLossPct],["The maximum trades per day",e.mm?.maxTradesPerDay]])if(!ri(i))return(0,r.conHuecos)((0,o.t)("{field} is not a number."),{field:(0,o.t)(t,"json field")});if(e.mm?.maxBarsInTrade!==void 0&&!ri(e.mm.maxBarsInTrade))return(0,o.t)('"Maximum bars in a trade" is not a number.');if(e.mm?.maxMinutesInTrade!==void 0&&!ri(e.mm.maxMinutesInTrade))return(0,o.t)('"Maximum minutes in a trade" is not a number.');if(e.mm?.closeAtHourUtc!==void 0&&null!==e.mm.closeAtHourUtc&&!ri(e.mm.closeAtHourUtc))return(0,o.t)('"Close before hour" is not a number, nor is it switched off.');for(let[t,i]of[['"Trade from"',e.mm?.tradeFromHourUtc],['"Trade until"',e.mm?.tradeToHourUtc],['"Close on Friday"',e.mm?.closeOnFridayHourUtc]])if(null!=i&&!ri(i))return(0,r.conHuecos)((0,o.t)("{field} is not a number, nor is it switched off."),{field:(0,o.t)(t,"json field")});for(let[t,i]of[['"Cut-off on drawdown"',e.mm?.killMaxDrawdownPct],['"Cut-off on a losing streak"',e.mm?.killMaxConsecutiveLosses],['"Cut-off on the week"',e.mm?.killMaxWeeklyLossPct]])if(void 0!==i&&!ri(i))return(0,r.conHuecos)((0,o.t)("{field} is not a number."),{field:(0,o.t)(t,"json field")});let t=e.risk;if(t?.stopMode!==void 0&&"PIPS"!==t.stopMode&&"ATR"!==t.stopMode&&"PERCENT"!==t.stopMode)return(0,r.conHuecos)((0,o.t)('"{value}" is not a way of measuring the stop.'),{value:String(t.stopMode)});for(let[e,i]of[["stopLossFactor","The stop's factor"],["takeProfitFactor","The target's factor"],["stopAtrPeriod","The period of the stop's ATR"]])if(t?.[e]!==void 0&&!ri(t[e]))return(0,r.conHuecos)((0,o.t)("{field} is not a number."),{field:(0,o.t)(i,"json field")});if(!rt.has(e.sizing))return(0,r.conHuecos)((0,o.t)('"{value}" is not a way of sizing the position.'),{value:String(e.sizing)});if(!rr.has(e.mm?.trailingStopMode))return(0,r.conHuecos)((0,o.t)('"{value}" is not a trailing mode.'),{value:String(e.mm?.trailingStopMode)});if(void 0!==e.entry){if(!t7(e.entry))return(0,o.t)("The entry order is not an order.");if(!ro.has(e.entry.kind))return(0,r.conHuecos)((0,o.t)('"{value}" is not an entry type.'),{value:String(e.entry.kind)});if(!ri(e.entry.offsetPips))return(0,o.t)("The entry order's distance is not a number.");if(!ri(e.entry.expiryBars))return(0,o.t)("The entry order's expiry is not a number.");for(let[t,r]of[["levelLong","The level of the buy order"],["levelShort","The level of the sell order"]]){let i=e.entry[t];if(void 0===i)continue;let a=re(i,(0,o.t)(r,"json field"));if(a)return a}}return null}(l);if(d)return{ok:!1,motivo:(0,r.conHuecos)((0,o.t)("The strategy in the file is not valid: {problem}"),{problem:d})};let h=(0,t.validateStrategy)(l);return h.length>0?{ok:!1,motivo:(0,r.conHuecos)((0,o.t)("The strategy in the file is not valid: {problem}"),{problem:h.map(e=>(0,o.t)(e)).join(" ")})}:{ok:!0,estrategia:l,procedencia:t7(i.procedencia)?i.procedencia:null}}e.s(["leerEstrategiaJson",0,rs],89197);var rn=e.i(59665);let rl="modulos-propios";function rd(e,t){let r=e=>e.seriesId&&"primary"!==e.seriesId?{...e,seriesId:t(e.seriesId)}:e;return{...e,left:r(e.left),right:"indicator"===e.right.kind?{...e.right,ref:r(e.right.ref)}:e.right}}let rh=({group:e,...t})=>structuredClone({...t,id:""}),rc=e=>e.trim().replace(/\s+/g," ").slice(0,60),ru=(e,t)=>rc(e).toLocaleLowerCase()===rc(t).toLocaleLowerCase();function rf(e){if(!Array.isArray(e))return[];let r=new Set;return e.flatMap(e=>{if("string"!=typeof e?.id||""===e.id||r.has(e.id)||"string"!=typeof e.nombre||""===rc(e.nombre)||!Array.isArray(e.conditions)||0===e.conditions.length||null==e.op&&e.conditions.length>1)return[];let o=e.conditions.map(e=>e&&"object"==typeof e?{...e,group:void 0}:e),i=rs(JSON.stringify({formato:"botfactoryfx.estrategia",version:Z,estrategia:{...(0,t.defaultStrategy)(),entryLong:{op:e.op??"AND",conditions:o}}}));if(!i.ok)return[];r.add(e.id);let a=Object.entries(e.mercados??{}).filter(([,e])=>"string"==typeof e&&""!==e);return[{id:e.id,nombre:rc(e.nombre),...null!=e.op?{op:e.op}:{},conditions:i.estrategia.entryLong.conditions.map(rh),...a.length>0?{mercados:Object.fromEntries(a)}:{}}]})}let rp=e=>{try{return rf(JSON.parse(e??"[]"))}catch{return[]}},rb="Your modules could not be read or saved.";async function rm(e,t){let r=await e("/api/settings",t),i=await r.json().catch(()=>null);if(!r.ok)throw(0,t5.errorDelServidor)(i,(0,o.t)(rb));return i}async function rg(e=fetch){return rp((await rm(e))[rl])}let ry=Promise.resolve();async function r_(e,t){let i;try{i=JSON.parse((await rm(t))[rl]??"[]")}catch(e){throw e instanceof SyntaxError?Error((0,o.t)(rb)):e}if(!Array.isArray(i))throw Error((0,o.t)(rb));let a=rf(i),s=new Set(a.map(e=>e.id)),n=i.filter(e=>e&&"object"==typeof e&&!s.has(e.id)),l=e(a);if(l.length>200&&l.length>a.length)throw Error((0,r.conHuecos)((0,o.t)("You already have {n} modules saved, and no more fit. Remove one first."),{n:200}));return await rm(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({[rl]:JSON.stringify([...n,...l])})}),l}e.s(["CLAVE_DE_LOS_PROPIOS",0,rl,"TOPE_DE_PROPIOS",0,200,"cambiarLosPropios",0,function(e,t=fetch){let r=ry.then(()=>r_(e,t));return ry=r.catch(()=>{}),r},"conOtro",0,function(e,t){let r=e.findIndex(e=>ru(e.nombre,t.nombre));return r<0?[...e,t]:e.map((e,o)=>o===r?{...t,id:e.id}:e)},"delLienzo",0,function(e,r,o,i,a=[]){let s=e[r],n=rc(i);if(""===n)return null;let l=(e,r)=>{let o={};for(let t of e)rd(t,e=>{let t=a.find(t=>t.id===e);return t&&(o[e]=t.nombre),e});return{id:(0,t.newId)(),nombre:n,...r?{op:r}:{},conditions:e,...Object.keys(o).length>0?{mercados:o}:{}}};if("condicion"in o){let e=s.conditions.find(e=>e.id===o.condicion);return e?l([rh(e)]):null}let d=s.groups?.find(e=>e.id===o.grupo),h=s.conditions.filter(e=>e.group===o.grupo);return d&&h.length>0?l(h.map(rh),d.op):null},"leerPropios",0,rp,"losPropios",0,rg,"mismoNombre",0,ru,"nombreLimpio",0,rc,"ponerPropio",0,function(e,r,o,i,a,s=[]){let n=new Set,l=e=>{let t=o.mercados?.[e];if(void 0===t)return e;let r=s.find(r=>r.id===e&&r.nombre===t)??s.find(e=>e.nombre===t);return r||n.add(t),r?.id??t},d=o.conditions.map(e=>rd({...structuredClone(e),id:(0,t.newId)()},l));if(void 0===o.op)return{cambio:(0,rn.anadir)(e,r,d[0],i,a),elegido:(0,rn.idDeCondicion)(r,d[0].id),faltan:[...n]};let h={id:(0,t.newId)(),op:o.op};return{cambio:(0,rn.anadirGrupo)(e,r,h,d,i),elegido:(0,rn.idDeGrupo)(r,h.id),faltan:[...n]}}],16136)},68058,e=>{"use strict";var t=e.i(80713),r=e.i(23734);let o="1.5.0",i={account:"1.4.0",positions:"1.4.0",offset:"1.4.0",spread:"1.4.0",fromTicket:"1.4.0",sesiones:"1.5.0"};function a(e,t=o){let r=e.split(".").map(e=>Number(e)),i=t.split(".").map(e=>Number(e));if(r.some(e=>!Number.isFinite(e)))return!0;for(let e=0;e<Math.max(r.length,i.length);e++){let t=r[e]??0,o=i[e]??0;if(t!==o)return t<o}return!1}let s=["M1","M5","M15","M30","H1","H4","D1","W1","MN1"];function n(e){return!!/^\d{4}-\d{2}-\d{2}$/.test(e)&&Number.isFinite(Date.parse(`${e}T00:00:00Z`))}e.s(["CONNECTOR_DIR",0,"BotFactoryFX","CONNECTOR_DIR_MT4",0,"BotFactoryFX-MT4","CONNECTOR_TIMEFRAMES",0,s,"SHIPPED_CONNECTOR_VERSION",0,o,"SHIPPED_MT4_CONNECTOR_VERSION",0,"1.5.0","composeRatesRequest",0,function(e){let t,o=e.symbol.trim();if(!o)return{ok:!1,error:"Pick an instrument."};if(/[\r\n=]/.test(o))return{ok:!1,error:"That instrument name cannot be sent."};let i="MN"===(t=e.timeframe.trim().toUpperCase())?"MN1":s.includes(t)?t:null;if(!i)return{ok:!1,...(0,r.falloConPlantilla)('MetaTrader has no timeframe called "{timeframe}".',{timeframe:e.timeframe})};let a=["op=rates",`symbol=${o}`,`tf=${i}`];if(e.from&&e.to)return n(e.from)&&n(e.to)?e.from>e.to?{ok:!1,error:"The range starts after it ends."}:(a.push(`from=${e.from}`,`to=${e.to}`),{ok:!0,body:a.join("\n")+"\n"}):{ok:!1,error:"Dates go as YYYY-MM-DD."};let l=e.bars??0;return!Number.isInteger(l)||l<1?{ok:!1,error:"Ask for at least one bar, or give a date range."}:l>2e5?{ok:!1,...(0,r.falloConPlantilla)("{bars} bars in one request is more than one answer should carry. Use a date range instead.",{bars:l})}:(a.push(`n=${l}`),{ok:!0,body:a.join("\n")+"\n"})},"connectorIsStale",0,a,"connectorSabe",0,function(e,t){return!a(e,i[t])},"describeStatus",0,function(e){let t=[e.terminal];return e.build&&t.push(`build ${e.build}`),e.account&&t.push(`#${e.account}`),e.server&&t.push(e.server),t.join(" · ")},"fichaSegunElTerminal",0,function(e){return e.point>0&&e.contractSize>0?{pipSize:3===e.digits||5===e.digits?10*e.point:e.point,unitsPerLot:e.contractSize,accountSide:"USD"!==e.currencyProfit&&"USD"===e.currencyBase?"base":"quote",pipValueApproximated:"USD"!==e.currencyProfit,source:`MetaTrader \xb7 ${e.server||"conector"}`,venueGroup:e.path||void 0,profitCurrency:/^[A-Z]{3}$/.test(e.currencyProfit)?e.currencyProfit:void 0,baseCurrency:/^[A-Z]{3}$/.test(e.currencyBase)?e.currencyBase:void 0}:null},"filtrarSimbolosDelTerminal",0,function(e,t){let r=t.trim().toUpperCase();return""===r?[...e]:e.filter(e=>e.toUpperCase().includes(r))},"parseKeyValues",0,function(e){let t={};for(let r of e.split(/\r?\n/)){let e=r.indexOf("=");e<=0||(t[r.slice(0,e).trim()]=r.slice(e+1).trim())}return t},"parseSpec",0,function(e){var r;let o,i=new Map;for(let t of e.split(/\r?\n/)){let e=t.indexOf("=");e<=0||i.set(t.slice(0,e).trim(),t.slice(e+1).trim())}let a=i.get("symbol")??"";if(!a)return null;let s=e=>{let t=Number(i.get(e));return Number.isFinite(t)?t:0};return{symbol:a,description:i.get("description")??"",digits:s("digits"),point:s("point"),spreadPuntos:s("spread"),spreadFlotante:"1"===i.get("spread_float"),bid:s("bid"),ask:s("ask"),tickSize:s("tick_size"),tickValue:s("tick_value"),contractSize:s("contract_size"),currencyBase:i.get("currency_base")??"",currencyProfit:i.get("currency_profit")??"",currencyMargin:i.get("currency_margin")??"",accountCurrency:i.get("account_currency")??"",swapMode:s("swap_mode"),swapLong:s("swap_long"),swapShort:s("swap_short"),swap3days:s("swap_3days"),volumeMin:s("volume_min"),volumeMax:s("volume_max"),volumeStep:s("volume_step"),stopsLevel:s("stops_level"),freezeLevel:s("freeze_level"),path:i.get("path")??"",sector:i.get("sector")??"",industry:i.get("industry")??"",tickTime:s("tick_time"),server:i.get("server")??"",leidoEn:s("read_at"),sesiones:(r=e,o=e=>r.split(/\r?\n/).filter(t=>t.startsWith(`${e}=`)).map(t=>t.slice(e.length+1).split(",").map(Number)).map(([e,t,r])=>({dia:e,desde:t,hasta:r})),(0,t.normalizarSesiones)({negociacion:o("session_trade"),cotizacion:o("session_quote")}))}},"spreadDelTerminalEnPips",0,function(e,t){return e.point>0&&t>0?e.spreadPuntos*e.point/t:null}])},8020,59213,6214,86316,59901,10382,79206,e=>{"use strict";e.s(["NUMEROS_IMPOSIBLES",()=>N,"generatePython",()=>X],59901),e.s(["MAGIC_DE_ANTES",0,0x13500ba,"magicDe",0,function(e){let t=0x811c9dc5;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,0x1000193)>>>0;let r=0x7fffffff&t;return r<1e3&&(r+=1e3),0x13500ba===r&&(r+=1),r}],8020);let t="#BFX-JOURNAL",r=new Set(["mql5","mql4","jforex"]),o=new Set(["-","P","W","D"]);function i(e){if(void 0===e||""===e.trim())return null;let t=Number(e);return Number.isFinite(t)?t:null}function a(e){return e>0?1:e<0?-1:0}e.s(["CODIGOS_JFOREX",0,{hecha:1,puesta:2,rechazadaAlMandar:10,llenadoRechazado:11,cierreRechazado:12,cambioRechazado:13,sinRespuesta:20,plataforma:21},"DIARIO_CABECERA",0,t,"DIARIO_CARPETA",0,"journal","DIARIO_VERSION",0,1,"PARA_QUE",0,{entrada:"entry",orden:"place",quitar:"cancel",salida:"exit",tiempo:"time",corte:"cut",stop:"stop",stopAlcanzado:"stop-hit",ajuste:"anchor",ajusteAlcanzado:"anchor-hit",tarde:"late"},"leerDiarioDelRobot",0,function(e){let s=null,n=[],l=new Map,d=[],h=[],c=0;for(let u of"string"==typeof e?[e]:e)for(let e of u.split(/\r?\n/)){let u=e.trim();if(""===u)continue;let f=u.split(",");if(f[0]===t){let e=i(f[1]),t=i(f[5]);if(null===e||null===t||!r.has(f[2])||f.length<7){c++;continue}s={version:e,lengua:f[2],simbolo:f[3],magic:f[4],periodoS:t,nombre:f.slice(6).join(",")};continue}if("S"===f[0]&&4===f.length){let[e,t,r]=[i(f[1]),i(f[2]),i(f[3])];if(null===e||null===t||null===r){c++;continue}n.push({t:1e3*e,saldo:t,huso:r});continue}if("B"===f[0]&&7===f.length){let[e,t]=[i(f[1]),i(f[2])],r=[f[3],f[4],f[5]];if(null===e||null===t||!r.every(e=>"0"===e||"1"===e)||!o.has(f[6])){c++;continue}l.set(1e3*e,{t:1e3*e,cierre:t,salir:"1"===f[3],largo:"1"===f[4],corto:"1"===f[5],puerta:f[6]});continue}if("O"===f[0]&&13===f.length){let[e,t,,,r,o,s,n,l,h,u,p]=f.slice(1).map(i);if(null===e||null===t||null===r||null===o||null===s||null===n||null===l||null===h||null===u||null===p||""===f[3]||""===f[4]){c++;continue}d.push({vela:1e3*e,t:1e3*t,que:f[3],ticket:f[4],lado:a(r),lotes:o,pedido:s,sl:n,tp:l,ok:1===h,codigo:u,obtenido:p});continue}if("F"===f[0]&&6===f.length){let[e,t,r,o]=[i(f[1]),i(f[2]),i(f[4]),i(f[5])];if(null===e||null===t||null===r||null===o||""===f[3]){c++;continue}h.push({vela:1e3*e,t:1e3*t,ticket:f[3],lado:a(r),precio:o});continue}c++}let u=(e,t)=>e.t-t.t;return{cabecera:s,arranques:n.sort(u),velas:[...l.values()].sort(u),ordenes:d.sort(u),llenados:h.sort(u),ilegibles:c}}],59213);var s=e.i(3517);function n(e){let t=e.entry;return t&&"MARKET"!==t.kind?{largo:t.levelLong,corto:t.levelShort}:{}}function l(e){let{largo:t,corto:r}=n(e),o=(0,s.atrDelStop)(e.risk),i=(e,t)=>({id:e,left:t,op:"GREATER_THAN",right:{kind:"constant",value:0}});return{op:"AND",conditions:[...t?[i("nivel-largo",t)]:[],...r?[i("nivel-corto",r)]:[],...o?[i("atr-del-stop",o)]:[]]}}function d(e){return[e.entryLong,e.entryShort,e.exit,l(e)]}e.s(["bloqueDeLaEntrada",0,l,"bloquesQueLee",0,d,"nivelesDeEntrada",0,n],6214);var h=e.i(83174),c=e.i(61634),u=e.i(18531),f=e.i(84705),p=e.i(39409),b=e.i(17769),m=e.i(62230),g=e.i(28795),y=e.i(46977),_=e.i(17150);function w(e,t){return(0,_.seriesQueNombra)(e).flatMap(e=>t[e]?[t[e]]:[])}function k(e,t){let r=(0,_.seriesQueNombra)(e);if(0===r.length)return null;let o=r.filter(e=>!t[e]);if(o.length>0)return{reason:"This strategy reads a series that is not loaded, so the file cannot know which market and timeframe it is. Add it under Reference series — in Build or in the Autopilot — and export again.",detail:o.join(", ")};let i=r.filter(e=>""===t[e].symbol);if(i.length>0)return{reason:"A reference series this strategy reads has no symbol, so the file cannot know which market to ask for. Load it again with its symbol and export again.",detail:i.join(", ")};let a=r.filter(e=>t[e].bars<2);return a.length>0?{reason:"A reference series this strategy reads has fewer than two bars, so the backtest could not tell when its bars close and never read it. Load a longer one and export again.",detail:a.join(", ")}:null}let S="This platform has no bars on the timeframe of a reference series this strategy reads, and the file would have to read a different one from the one that was measured.",T=e=>`${e.id} (${e.timeframe})`;e.s(["SIN_ESA_TEMPORALIDAD",0,S,"detalleDeTemporalidad",0,T,"impedimentoDeReferencias",0,k,"referenciasParaExportar",0,function(e){let t={};for(let o of e){var r;let{code:e,minutes:i}=(r=(0,y.detectTimeframeMinutes)(o.candles))>=40320&&r<=44640?{code:"MN",minutes:43200}:{code:(0,y.codeForMinutes)(r),minutes:r},a=o.candles[o.candles.length-1];t[o.id]={id:o.id,symbol:o.symbol.trim(),timeframe:e,minutes:i,declaredTimeframe:o.timeframe,bars:o.candles.length,...a&&Number.isFinite(a.timestamp)&&Number.isFinite(a.close)?{lastTime:a.timestamp,lastClose:a.close}:{}}}return t},"seriesQueLee",0,w],86316);var $=e.i(3570),E=e.i(23734);let v={precio:(e,t)=>`${({open:"opens",high:"highs",low:"lows",close:"closes"})[e]}[i${0===t?"":` - ${t}`}]`,abs:e=>`abs(${e})`,max:(e,t)=>`max(${e}, ${t})`,min:(e,t)=>`min(${e}, ${t})`,y:"and",o:"or"},x={CLOSE:{build:()=>"list(closes)",needs:[]},OPEN:{build:()=>"list(opens)",needs:[]},HIGH:{build:()=>"list(highs)",needs:[]},LOW:{build:()=>"list(lows)",needs:[]},PREV_CLOSE:{build:()=>"shifted(closes, 1)",needs:["shifted"]},RANGE:{build:()=>"[h - l for h, l in zip(highs, lows)]",needs:[]},BODY:{build:()=>"[abs(c - o) for c, o in zip(closes, opens)]",needs:[]},SMA:{build:e=>`sma(closes, ${e})`,needs:["sma"]},EMA:{build:e=>`ema(closes, ${e})`,needs:["ema"]},SMMA:{build:e=>`smma(closes, ${e})`,needs:["smma"]},LWMA:{build:e=>`lwma(closes, ${e})`,needs:["lwma"]},ADX:{build:e=>`adx(highs, lows, closes, ${e})`,needs:["adx"]},PSAR:{build:()=>"psar(highs, lows, closes)",needs:["psar"]},ICHIMOKU_TENKAN:{build:()=>"midpoint(highs, lows, 9)",needs:["midpoint"]},ICHIMOKU_KIJUN:{build:()=>"midpoint(highs, lows, 26)",needs:["midpoint"]},ICHIMOKU_SENKOU_A:{build:()=>`displaced(senkou_a(highs, lows), ${f.ICHIMOKU_DESPLAZAMIENTO})`,needs:["senkou_a","displaced"]},ICHIMOKU_SENKOU_B:{build:()=>`displaced(midpoint(highs, lows, 52), ${f.ICHIMOKU_DESPLAZAMIENTO})`,needs:["midpoint","displaced"]},RSI:{build:e=>`rsi(closes, ${e})`,needs:["rsi"]},STOCH_K:{build:e=>`stoch_k(highs, lows, closes, ${e})`,needs:["stoch_k"]},STOCH_D:{build:e=>`stoch_d(highs, lows, closes, ${e})`,needs:["stoch_d"]},CCI:{build:e=>`cci(highs, lows, closes, ${e})`,needs:["cci"]},WILLIAMS_R:{build:e=>`williams_r(highs, lows, closes, ${e})`,needs:["williams_r"]},DEMARKER:{build:e=>`demarker(highs, lows, ${e})`,needs:["demarker"]},MFI:{build:e=>`mfi(highs, lows, closes, volumes, ${e})`,needs:["mfi"]},RVI:{build:e=>`rvi(opens, highs, lows, closes, ${e})`,needs:["rvi"]},ROC:{build:e=>`roc(closes, ${e})`,needs:["roc"]},MACD:{build:e=>`macd_line(closes, ${e})`,needs:["macd_line"]},MACD_SIGNAL:{build:e=>`macd_signal(closes, ${e})`,needs:["macd_signal"]},MACD_HIST:{build:e=>`macd_hist(closes, ${e})`,needs:["macd_hist"]},AO:{build:()=>"awesome(highs, lows)",needs:["awesome"]},AC:{build:()=>"acceleration(highs, lows)",needs:["acceleration"]},TRIX:{build:e=>`trix(closes, ${e})`,needs:["trix"]},ATR:{build:e=>`atr(highs, lows, closes, ${e})`,needs:["atr"]},STDDEV:{build:e=>`stddev(closes, ${e})`,needs:["stddev"]},BB_UPPER:{build:e=>`bollinger(closes, ${e}, "upper")`,needs:["bollinger"]},BB_MIDDLE:{build:e=>`bollinger(closes, ${e}, "middle")`,needs:["bollinger"]},BB_LOWER:{build:e=>`bollinger(closes, ${e}, "lower")`,needs:["bollinger"]},BB_WIDTH:{build:e=>`bb_width(closes, ${e})`,needs:["bb_width"]},KELTNER_UPPER:{build:e=>`keltner(highs, lows, closes, ${e}, "upper")`,needs:["keltner"]},KELTNER_LOWER:{build:e=>`keltner(highs, lows, closes, ${e}, "lower")`,needs:["keltner"]},CHAIKIN_VOL:{build:e=>`chaikin_vol(highs, lows, ${e})`,needs:["chaikin_vol"]},HIGHEST:{build:e=>`highest(highs, ${e})`,needs:["highest"]},LOWEST:{build:e=>`lowest(lows, ${e})`,needs:["lowest"]},SESSION_HIGH:{build:()=>'session_level(times, opens, highs, lows, closes, "high")',needs:["session_level"]},SESSION_LOW:{build:()=>'session_level(times, opens, highs, lows, closes, "low")',needs:["session_level"]},SESSION_OPEN:{build:()=>'session_level(times, opens, highs, lows, closes, "open")',needs:["session_level"]},SESSION_CLOSE:{build:()=>'session_level(times, opens, highs, lows, closes, "close")',needs:["session_level"]},HOUR:{build:()=>"[float((t // 3600000) % 24) for t in times]",needs:[]},DAY_OF_WEEK:{build:()=>"[float((t // 86400000 + 3) % 7 + 1) for t in times]",needs:[]},...function(){let e={};for(let t of m.PATTERN_TYPES)e[t]={build:()=>(function(e){let t=(0,m.miraLaAnterior)(e)?"i >= 1 and ":"";return`[1.0 if ${t}(${(0,m.expresionDePatron)(e,v)}) else 0.0 for i in range(len(closes))]`})(t),needs:[]};return e}()},I=new Set([...Object.keys(x),"CUSTOM"]);function O(e){return e.seriesId??"primary"}function P(e){let t="CUSTOM"===e.type?`CUSTOM:${e.expression??""}`:`${e.type}_${(0,s.periodoQueSeLee)(e.type,e.period)}`;return`${O(e)}|${t}`}function A(e){let t=String((0,s.periodoQueSeLee)(e.type,e.period)).replace("-","n"),r=`ind_${e.type.toLowerCase()}_${t}`,o=O(e);return"primary"===o?r:`${o}:${r}`}let B=new Set(["IS_RISING","IS_FALLING","TURNS_UP","TURNS_DOWN"]),L=new Set(["SMA","EMA","SMMA","LWMA","ADX","RSI","STOCH_K","STOCH_D","CCI","WILLIAMS_R","DEMARKER","MFI","RVI","ROC","TRIX","ATR","STDDEV","CHAIKIN_VOL","HIGHEST","LOWEST"]),N="An indicator in this strategy has a period below 1 or a negative bars-ago. A period below 1 counts no bars, and a negative bars-ago reads a bar that has not closed yet, so the backtest measured something a bot cannot trade. Use whole numbers, a period of 1 or more and a bars-ago of 0 or more, and run the backtest again.";function M(e,t,r=0,o=!1){let i=e.barsAgo+r,a=t.get(P(e))??A(e),s=O(e);return"primary"===s||o?`at(ind[${JSON.stringify(a)}], i - ${i})`:`at_ref(ind[${JSON.stringify(a)}], ind[${JSON.stringify(`_pos:${s}`)}], i, ${i})`}function D(e,t,r=0){return"constant"===e.kind?C(e.value):M(e.ref,t,r)}function C(e){return"number"!=typeof e?"None":Number.isNaN(e)?'float("nan")':e===1/0?'float("inf")':e===-1/0?'float("-inf")':String(e)}let R={"+":"nadd","-":"nsub","*":"nmul","/":"ndiv"},F={abs:"nabs",sqrt:"nsqrt",max:"nmax",min:"nmin"};function U(e,t){let r=M(e.left,t),o=M(e.left,t,1),i=M(e.left,t,2),a=D(e.right,t),s=D(e.right,t,1);switch(e.op){case"GREATER_THAN":return`gt(${r}, ${a})`;case"LESS_THAN":return`lt(${r}, ${a})`;case"GREATER_EQUAL":return`ge(${r}, ${a})`;case"LESS_EQUAL":return`le(${r}, ${a})`;case"EQUAL":return`eq(${r}, ${a})`;case"CROSS_ABOVE":return`crossed(${o}, ${s}, ${r}, ${a}, True)`;case"CROSS_BELOW":return`crossed(${o}, ${s}, ${r}, ${a}, False)`;case"IS_RISING":return`gt(${r}, ${o})`;case"IS_FALLING":return`lt(${r}, ${o})`;case"TURNS_UP":return`turned(${i}, ${o}, ${r}, True)`;case"TURNS_DOWN":return`turned(${i}, ${o}, ${r}, False)`;default:return e.op,"False"}}function H(e,t){if(0===e.conditions.length)return"    return False";let r=(0,h.escribirPiezas)(e,e=>e.negated?`(not ${U(e,t)})`:U(e,t),(e,t)=>`(${"AND"===e?"all":"OR"===e?"any":"not any"}([${t.join(", ")}]))`).map(e=>`        ${e}`);return"OR"===e.op?`    return any([
${r.join(",\n")},
    ])`:"NONE"===e.op?`    return not any([
${r.join(",\n")},
    ])`:`    return all([
${r.join(",\n")},
    ])`}let W=[{name:"at",code:`def at(series, i):
    """The value on one bar, or None when that bar does not exist."""
    if series is None or i < 0 or i >= len(series):
        return None
    return series[i]`},{name:"shifted",code:`def shifted(values, n):
    return [None] * n + list(values[:-n]) if n else list(values)`},{name:"sma",code:`def sma(values, period):
    out = [None] * len(values)
    for end in range(period - 1, len(values)):
        out[end] = sum(values[end - period + 1:end + 1]) / period
    return out`},{name:"ema",code:`def ema(values, period):
    out = [None] * len(values)
    if len(values) < period:
        return out
    k = 2 / (period + 1)
    v = sum(values[:period]) / period
    out[period - 1] = v
    for i in range(period, len(values)):
        v = values[i] * k + v * (1 - k)
        out[i] = v
    return out`},{name:"smma",code:`def smma(values, period):
    out = [None] * len(values)
    if len(values) < period:
        return out
    v = sum(values[:period]) / period
    out[period - 1] = v
    for i in range(period, len(values)):
        v = (v * (period - 1) + values[i]) / period
        out[i] = v
    return out`},{name:"lwma",code:`def lwma(values, period):
    out = [None] * len(values)
    weights = list(range(1, period + 1))
    total = sum(weights)
    for end in range(period - 1, len(values)):
        window = values[end - period + 1:end + 1]
        out[end] = sum(v * w for v, w in zip(window, weights)) / total
    return out`},{name:"rsi",needs:["smma"],code:`def rsi(values, period):
    out = [None] * len(values)
    if period < 1 or len(values) < 2:
        return out
    ups = []
    downs = []
    for i in range(1, len(values)):
        change = values[i] - values[i - 1]
        ups.append(change if change > 0 else 0.0)
        downs.append(-change if change < 0 else 0.0)
    avg_up = smma(ups, period)
    avg_down = smma(downs, period)
    for k in range(len(avg_up)):
        if avg_up[k] is None or avg_down[k] is None:
            continue
        # Change k belongs to bar k + 1.
        out[k + 1] = 100.0 if avg_down[k] == 0 else 100 - 100 / (1 + avg_up[k] / avg_down[k])
    return out`},{name:"roc",code:`def roc(values, period):
    out = [None] * len(values)
    for end in range(period, len(values)):
        past = values[end - period]
        if past != 0:
            out[end] = (values[end] - past) / past * 100
    return out`},{name:"true_range",code:`def true_range(highs, lows, closes, i):
    if i == 0:
        return highs[0] - lows[0]
    prev = closes[i - 1]
    return max(highs[i] - lows[i], abs(highs[i] - prev), abs(lows[i] - prev))`},{name:"atr",needs:["true_range"],code:`def atr(highs, lows, closes, period):
    # The plain mean of the period's true ranges. The engine's own comment says
    # Wilder, and its code does the mean; the code wins, because the code is what
    # the backtest measured. Fewer than one bar is no ATR at all, as in the
    # engine: a trailing stop on it does not trail.
    out = [None] * len(closes)
    if period < 1:
        return out
    for end in range(period, len(closes)):
        total = sum(true_range(highs, lows, closes, i) for i in range(end - period + 1, end + 1))
        out[end] = total / period
    return out`},{name:"_stddev",code:`def _stddev(window):
    if len(window) < 2:
        return 0.0
    m = sum(window) / len(window)
    return (sum((v - m) ** 2 for v in window) / len(window)) ** 0.5`},{name:"stddev",needs:["_stddev"],code:`def stddev(values, period):
    out = [None] * len(values)
    for end in range(period - 1, len(values)):
        out[end] = _stddev(values[end - period + 1:end + 1])
    return out`},{name:"_unpack_bollinger",code:`def _unpack_bollinger(period):
    if period >= 100:
        return (period // 100) or 20, ((period % 100) / 10) or 2
    return 20, 2`},{name:"bollinger",needs:["_stddev","_unpack_bollinger"],code:`def bollinger(values, period, band):
    p, dev = _unpack_bollinger(period)
    out = [None] * len(values)
    for end in range(p - 1, len(values)):
        window = values[end - p + 1:end + 1]
        m = sum(window) / p
        if band == "middle":
            out[end] = m
        else:
            sd = _stddev(window)
            out[end] = m + dev * sd if band == "upper" else m - dev * sd
    return out`},{name:"bb_width",needs:["bollinger"],code:`def bb_width(values, period):
    upper = bollinger(values, period, "upper")
    middle = bollinger(values, period, "middle")
    lower = bollinger(values, period, "lower")
    out = [None] * len(values)
    for i in range(len(values)):
        if upper[i] is None or middle[i] is None or lower[i] is None or middle[i] == 0:
            continue
        out[i] = (upper[i] - lower[i]) / middle[i]
    return out`},{name:"stoch_k",code:`def stoch_k(highs, lows, closes, period):
    out = [None] * len(closes)
    for end in range(period, len(closes)):
        hh = max(highs[end - period + 1:end + 1])
        ll = min(lows[end - period + 1:end + 1])
        rng = hh - ll
        out[end] = 50.0 if rng == 0 else (closes[end] - ll) / rng * 100
    return out`},{name:"stoch_d",needs:["stoch_k"],code:`def stoch_d(highs, lows, closes, period):
    # %D is the mean of three %K. The smoothing is fixed at 3, as in the engine.
    k = stoch_k(highs, lows, closes, period)
    out = [None] * len(closes)
    for end in range(period + 2, len(closes)):
        trio = [k[end], k[end - 1], k[end - 2]]
        if all(v is not None for v in trio):
            out[end] = sum(trio) / 3
    return out`},{name:"cci",code:`def cci(highs, lows, closes, period):
    out = [None] * len(closes)
    for end in range(period - 1, len(closes)):
        tps = [(highs[i] + lows[i] + closes[i]) / 3 for i in range(end - period + 1, end + 1)]
        m = sum(tps) / len(tps)
        mean_dev = sum(abs(v - m) for v in tps) / period
        out[end] = 0.0 if mean_dev == 0 else (tps[-1] - m) / (0.015 * mean_dev)
    return out`},{name:"_dm",code:`def _dm(highs, lows, i):
    """One bar's directional movement: how far the high rose, how far the low fell."""
    if i == 0:
        return 0.0, 0.0
    up = highs[i] - highs[i - 1]
    down = lows[i - 1] - lows[i]
    return (up if up > down and up > 0 else 0.0), (down if down > up and down > 0 else 0.0)`},{name:"adx",needs:["_dm","true_range","smma"],code:`def adx(highs, lows, closes, period):
    """Wilder's ADX: the DX smoothed a second time.

    Until 17-09-2026 this returned the bar's DX and said so — the engine did
    the same, and the four platform generators emitted the native iADX, which
    is the real thing. Measured on EURUSD, GBPJPY and BTC, the rule
    "ADX(14) > 25" gave a different answer on 30% of bars.
    """
    n = len(closes)
    out = [None] * n
    if period < 1 or n < 2:
        return out
    tr, plus, minus = [], [], []
    for i in range(1, n):
        tr.append(true_range(highs, lows, closes, i))
        p, m = _dm(highs, lows, i)
        plus.append(p)
        minus.append(m)
    s_tr = smma(tr, period)
    s_plus = smma(plus, period)
    s_minus = smma(minus, period)
    dx, bar_of = [], []
    for k in range(len(s_tr)):
        t, a, b = s_tr[k], s_plus[k], s_minus[k]
        if t is None or a is None or b is None:
            continue
        if t == 0:
            dx.append(0.0)
            bar_of.append(k + 1)
            continue
        plus_di = a / t * 100
        minus_di = b / t * 100
        total = plus_di + minus_di
        dx.append(0.0 if total == 0 else abs(plus_di - minus_di) / total * 100)
        bar_of.append(k + 1)
    smoothed = smma(dx, period)
    for k in range(len(smoothed)):
        if smoothed[k] is not None:
            out[bar_of[k]] = smoothed[k]
    return out`},{name:"psar",code:`def psar(highs, lows, closes):
    """Welles Wilder's parabolic SAR, step 0.02 and ceiling 0.2.

    What was here returned "the extreme of the last N bars" and said outright
    that it was not Wilder's SAR — a different indicator with a different shape.
    Meanwhile the generators emitted iSAR, which is Wilder's. The rule
    "close > PSAR" differed on 32% of bars. There is no period: this SAR has an
    acceleration step and a ceiling, not a window.
    """
    step, ceiling = 0.02, 0.2
    n = len(closes)
    out = [None] * n
    if n < 3:
        return out
    rising = closes[1] >= closes[0]
    sar = lows[0] if rising else highs[0]
    ep = highs[1] if rising else lows[1]
    af = step
    out[1] = sar
    for i in range(2, n):
        sar = sar + af * (ep - sar)
        if rising:
            sar = min(sar, lows[i - 1], lows[i - 2])
            if lows[i] < sar:
                rising = False
                sar = ep
                ep = lows[i]
                af = step
            elif highs[i] > ep:
                ep = highs[i]
                af = min(af + step, ceiling)
        else:
            sar = max(sar, highs[i - 1], highs[i - 2])
            if highs[i] > sar:
                rising = True
                sar = ep
                ep = highs[i]
                af = step
            elif lows[i] < ep:
                ep = lows[i]
                af = min(af + step, ceiling)
        out[i] = sar
    return out`},{name:"midpoint",code:`def midpoint(highs, lows, period):
    """The channel midpoint: (highest + lowest) / 2. Tenkan, Kijun and Senkou B."""
    out = [None] * len(highs)
    for end in range(period - 1, len(highs)):
        hh = max(highs[end - period + 1:end + 1])
        ll = min(lows[end - period + 1:end + 1])
        out[end] = (hh + ll) / 2
    return out`},{name:"displaced",code:`def displaced(values, bars):
    """Each bar gets the value computed \`bars\` bars earlier: the Ichimoku cloud
    under the current bar is the one computed 26 bars ago."""
    n = min(bars, len(values))
    return [None] * n + values[:len(values) - n]`},{name:"senkou_a",needs:["midpoint"],code:`def senkou_a(highs, lows):
    tenkan = midpoint(highs, lows, 9)
    kijun = midpoint(highs, lows, 26)
    return [None if t is None or k is None else (t + k) / 2 for t, k in zip(tenkan, kijun)]`},{name:"highest",code:`def highest(highs, period):
    # The highest high of the last \`period\` closed bars, the current one included.
    out = [None] * len(highs)
    for end in range(period - 1, len(highs)):
        out[end] = max(highs[end - period + 1:end + 1])
    return out`},{name:"lowest",code:`def lowest(lows, period):
    # The lowest low of the last \`period\` closed bars, the current one included.
    out = [None] * len(lows)
    for end in range(period - 1, len(lows)):
        out[end] = min(lows[end - period + 1:end + 1])
    return out`},{name:"williams_r",code:`def williams_r(highs, lows, closes, period):
    # Inverted: -100 is oversold and 0 is overbought.
    out = [None] * len(closes)
    for end in range(period - 1, len(closes)):
        hh = max(highs[end - period + 1:end + 1])
        ll = min(lows[end - period + 1:end + 1])
        rng = hh - ll
        out[end] = -50.0 if rng == 0 else (hh - closes[end]) / rng * -100
    return out`},{name:"demarker",code:`def demarker(highs, lows, period):
    out = [None] * len(highs)
    for end in range(period, len(highs)):
        up = down = 0.0
        for i in range(max(1, end - period + 1), end + 1):
            up += max(0.0, highs[i] - highs[i - 1])
            down += max(0.0, lows[i - 1] - lows[i])
        out[end] = 0.5 if up + down == 0 else up / (up + down)
    return out`},{name:"mfi",code:`def mfi(highs, lows, closes, volumes, period):
    out = [None] * len(closes)
    for end in range(period, len(closes)):
        pos = neg = 0.0
        for i in range(max(1, end - period + 1), end + 1):
            tp = (highs[i] + lows[i] + closes[i]) / 3
            prev = (highs[i - 1] + lows[i - 1] + closes[i - 1]) / 3
            flow = tp * volumes[i]
            if tp > prev:
                pos += flow
            elif tp < prev:
                neg += flow
        if neg == 0:
            out[end] = 100.0
        elif pos == 0:
            out[end] = 0.0
        else:
            out[end] = 100 - 100 / (1 + pos / neg)
    return out`},{name:"rvi",code:`def rvi(opens, highs, lows, closes, period):
    out = [None] * len(closes)
    if period < 1:
        return out

    def body(j):
        return closes[j] - opens[j]

    def span(j):
        return highs[j] - lows[j]

    for end in range(period + 2, len(closes)):
        num = 0.0
        den = 0.0
        for j in range(end - period + 1, end + 1):
            num += body(j) + 2 * body(j - 1) + 2 * body(j - 2) + body(j - 3)
            den += span(j) + 2 * span(j - 1) + 2 * span(j - 2) + span(j - 3)
        out[end] = 0.0 if den == 0 else num / den
    return out`},{name:"_unpack_macd",code:`def _unpack_macd(period):
    # Two periods packed into one number: 1226 is 12/26, and 122609 adds the
    # signal. This is the engine's encoding.
    if period >= 10000:
        return (period // 10000) or 12, ((period % 10000) // 100) or 26
    if period >= 100:
        return (period // 100) or 12, (period % 100) or 26
    return 12, 26`},{name:"_unpack_macd_signal",needs:["_unpack_macd"],code:`def _unpack_macd_signal(period):
    if period >= 10000:
        fast = (period // 10000) or 12
        slow = ((period % 10000) // 100) or 26
        return fast, slow, (period % 100) or 9
    fast, slow = _unpack_macd(period)
    return fast, slow, 9`},{name:"_macd_raw",needs:["ema"],code:`def _macd_raw(closes, fast, slow):
    f = ema(closes, fast)
    sl = ema(closes, slow)
    return [None if a is None or b is None else a - b for a, b in zip(f, sl)]`},{name:"macd_line",needs:["_unpack_macd","_macd_raw"],code:`def macd_line(closes, period):
    fast, slow = _unpack_macd(period)
    return _macd_raw(closes, fast, slow)`},{name:"macd_signal",needs:["_unpack_macd_signal","_macd_raw","ema"],code:`def macd_signal(closes, period):
    """The EMA of the MACD line, which is what "signal" means.

    It used to be the plain mean of the last few readings — not by choice: the
    helper the engine called could not smooth a window its own size. Differed
    on 6.5% of bars.

    Nothing before bar slow + signal - 1, one bar after the EMA's first value:
    the engine holds it back that long, and a value it never saw is a value the
    backtest never traded on.
    """
    fast, slow, signal = _unpack_macd_signal(period)
    line = _macd_raw(closes, fast, slow)
    out = [None] * len(closes)
    vals, bar_of = [], []
    for i in range(len(closes)):
        if line[i] is None:
            continue
        vals.append(line[i])
        bar_of.append(i)
    if len(vals) < signal:
        return out
    smoothed = ema(vals, signal)
    for k in range(len(smoothed)):
        if smoothed[k] is not None and bar_of[k] >= slow + signal - 1:
            out[bar_of[k]] = smoothed[k]
    return out`},{name:"macd_hist",needs:["_unpack_macd_signal","_macd_raw","macd_signal"],code:`def macd_hist(closes, period):
    fast, slow, _ = _unpack_macd_signal(period)
    line = _macd_raw(closes, fast, slow)
    sig = macd_signal(closes, period)
    return [None if a is None or b is None else a - b for a, b in zip(line, sig)]`},{name:"awesome",needs:["sma"],code:`def awesome(highs, lows):
    # Fixed 5 and 34 periods over the median price — Bill Williams' own.
    med = [(h + l) / 2 for h, l in zip(highs, lows)]
    fast = sma(med, 5)
    slow = sma(med, 34)
    out = [None] * len(med)
    for i in range(33, len(med)):
        if fast[i] is not None and slow[i] is not None:
            out[i] = fast[i] - slow[i]
    return out`},{name:"acceleration",needs:["awesome"],code:`def acceleration(highs, lows):
    ao = awesome(highs, lows)
    out = [None] * len(ao)
    for end in range(38, len(ao)):
        window = ao[end - 4:end + 1]
        if ao[end] is None or any(v is None for v in window):
            continue
        out[end] = ao[end] - sum(window) / 5
    return out`},{name:"trix",needs:["ema"],code:`def trix(closes, period):
    # Three chained EMAs. Each pass compacts the series by dropping the warm-up
    # gaps, so the k-th value belongs to bar k + 3*(period-1). That offset decides
    # which bar each number belongs to, and it is reproduced, not tidied away.
    out = [None] * len(closes)
    if period < 1:
        return out
    compact = lambda serie: [v for v in serie if v is not None]
    ema1 = compact(ema(closes, period))
    if len(ema1) < period:
        return out
    ema2 = compact(ema(ema1, period))
    if len(ema2) < period + 1:
        return out
    ema3 = compact(ema(ema2, period))
    if len(ema3) < 2:
        return out
    offset = 3 * (period - 1)
    for k in range(1, len(ema3)):
        bar = k + offset
        if bar >= len(closes):
            break
        if bar < period * 3:
            continue
        prev = ema3[k - 1]
        if prev == 0:
            continue
        out[bar] = (ema3[k] - prev) / prev * 100
    return out`},{name:"_unpack_keltner",code:`def _unpack_keltner(period):
    if period >= 100:
        return (period // 100) or 20, (period % 100) or 10
    return 20, 10`},{name:"keltner",needs:["ema","atr","_unpack_keltner"],code:`def keltner(highs, lows, closes, period, band):
    ema_period, atr_period = _unpack_keltner(period)
    mid = ema(closes, ema_period)
    width = atr(highs, lows, closes, atr_period)
    out = [None] * len(closes)
    for i in range(len(closes)):
        if mid[i] is None or width[i] is None:
            continue
        out[i] = mid[i] + 1.5 * width[i] if band == "upper" else mid[i] - 1.5 * width[i]
    return out`},{name:"_ema_at",code:`def _ema_at(values, end, period):
    """EMA over a loose window, seeded on its own first values."""
    if end < period - 1:
        return None
    k = 2 / (period + 1)
    v = sum(values[:period]) / period
    for i in range(period, end + 1):
        v = values[i] * k + v * (1 - k)
    return v`},{name:"chaikin_vol",needs:["_ema_at"],code:`def chaikin_vol(highs, lows, period):
    # Ten-bar percentage change of the range's EMA. The EMA is seeded inside each
    # window rather than carried from the whole series: that is what the engine
    # does, and it is not the same number.
    lookback = 10
    out = [None] * len(highs)
    for end in range(period + lookback, len(highs)):
        hl = [highs[i] - lows[i] for i in range(end - period - lookback + 1, end + 1)]
        now = _ema_at(hl, len(hl) - 1, period)
        past = _ema_at(hl, len(hl) - 1 - lookback, period)
        if now is None or past is None or past == 0:
            continue
        out[end] = (now - past) / past * 100
    return out`},{name:"session_level",code:`def session_level(times, opens, highs, lows, closes, which):
    # The PREVIOUS day, in UTC. Today's high is not known until today is over,
    # and a strategy reading it would be reading the future.
    out = [None] * len(closes)
    start = 0
    prev = None
    for k in range(len(closes)):
        if k > 0 and times[k] // 86400000 != times[k - 1] // 86400000:
            prev = {
                "high": max(highs[start:k]),
                "low": min(lows[start:k]),
                "open": opens[start],
                "close": closes[k - 1],
            }
            start = k
        out[k] = None if prev is None else prev[which]
    return out`},{name:"_finite",code:`def _finite(v):
    return v if float("-inf") < v < float("inf") else None`},{name:"nadd",code:"def nadd(a, b): return None if a is None or b is None else a + b"},{name:"nsub",code:"def nsub(a, b): return None if a is None or b is None else a - b"},{name:"nmul",needs:["_finite"],code:"def nmul(a, b): return None if a is None or b is None else _finite(a * b)"},{name:"ndiv",needs:["_finite"],code:"def ndiv(a, b): return None if a is None or b is None or b == 0 else _finite(a / b)"},{name:"nneg",code:"def nneg(a): return None if a is None else -a"},{name:"nabs",code:"def nabs(a): return None if a is None else abs(a)"},{name:"nsqrt",code:"def nsqrt(a): return None if a is None or a < 0 else a ** 0.5"},{name:"nmax",code:"def nmax(a, b): return None if a is None or b is None else max(a, b)"},{name:"nmin",code:"def nmin(a, b): return None if a is None or b is None else min(a, b)"}],K=new Map(W.map(e=>[e.name,e]));function X(e,t=null,r={},o={}){var i;let a,h,f,m,y,_,w,v,D,U,{usages:eo,badExpressions:ei,otherSeries:ea}=(h=new Map,f=[],m=new Set,y=0,_=e=>{let t=O(e);"primary"!==t&&m.add(t);let r=P(e);if(!h.has(r)){if("CUSTOM"===e.type){let o=e.expression??"",i=(0,p.parseCached)(o);if(!i.ok)return void f.push(`\xab${o}\xbb — ${i.error}`);let a=++y,s="primary"===t?`ind_custom_${a}`:`${t}:ind_custom_${a}`;for(let a of(h.set(r,{ref:e,serie:t,name:s,custom:{source:o,ast:i.ast}}),i.leaves))_({type:a.type,period:a.period,barsAgo:a.barsAgo,seriesId:e.seriesId});return}h.set(r,{ref:e,serie:t,name:A(e)})}},w=e=>{"indicator"===e.kind&&_(e.ref)},(v=e=>{for(let t of e.conditions)_(t.left),B.has(t.op)||w(t.right)})(e.entryLong),v(e.entryShort),v(e.exit),v(l(e)),(D=[...h.values()]).sort((e,t)=>Number(!!e.custom)-Number(!!t.custom)),{usages:D,badExpressions:f,otherSeries:[...m].sort()}),es=[...new Set(eo.map(e=>e.ref.type).filter(e=>!I.has(e)))];if(es.length>0)return{ok:!1,missing:es,reason:"The Python bot computes the indicators itself, ported from the engine, so that it does exactly what the backtest measured. These are not ported yet, and exporting without them would give a robot trading on a different formula from the one that was judged. The other four platforms do support them.",detail:es.join(", ")};if(ea.length>0){let t=k(e,r);if(t)return{ok:!1,missing:[],...t};let o=ea.filter(e=>!Q[r[e]?.timeframe??""]);if(o.length>0)return{ok:!1,missing:[],reason:S,detail:o.map(e=>r[e]?T(r[e]):e).join(", ")}}if(ei.length>0)return{ok:!1,missing:[],reason:"A formula of your own will not parse. Fix it in the builder and export again.",detail:ei.join("; ")};let en=function(e){let t=new Set,r=e=>{let r=O(e),o=(0,b.componentesEnTexto)(e.type,e.period)??e.period,i=`${"primary"===r?"":`${r} \xb7 `}${"CUSTOM"===e.type?"CUSTOM":`${e.type}(${o})`}`;!Number.isInteger(e.barsAgo)||e.barsAgo<0?t.add(`${i}[${e.barsAgo}]`):L.has(e.type)&&!(Number.isInteger(e.period)&&e.period>=1)&&t.add(i)};for(let t of d(e))for(let e of t.conditions)r(e.left),B.has(e.op)||"indicator"!==e.right.kind||r(e.right.ref);return[...t]}(e);if(en.length>0)return{ok:!1,missing:[],reason:N,detail:en.join(", ")};let el=q(e);if("MARKET"!==el.kind&&!(el.offsetPips>=0))return{ok:!1,missing:[],reason:"The entry order in this strategy is set at a negative distance, on the wrong side of the price. That is not an order that waits: on the next bar it is already passed, and the backtest fills it at that bar's open, as a market entry. Set a distance of zero or more in the builder, or enter at the market, and export again.",detail:`${el.offsetPips} pips`};let ed=J[e.timeframe.toUpperCase()];if(!ed)return{ok:!1,missing:[],reason:"Hyperliquid has no bars on the timeframe this strategy trades: it has no 3- or 6-hour bars, its week starts on Thursday and its month is thirty days. The bot would decide on bars that were never measured.",detail:e.timeframe};let eh=new Map(eo.map(e=>[P(e.ref),e.name])),ec=e=>eo.filter(t=>t.serie===e),eu=ec("primary").filter(e=>!e.custom),ef=ec("primary").filter(e=>e.custom),ep=ea.map(e=>r[e]),eb=ep.length>0,em=e=>"primary"===e.serie?`_${e.name}`:`_ref${ea.indexOf(e.serie)}_${e.name.slice(e.serie.length+1)}`,eg=e=>e.custom?`    ind[${JSON.stringify(e.name)}] = [${em(e)}(ind, i) for i in range(len(closes))]`:`    ind[${JSON.stringify(e.name)}] = ${x[e.ref.type].build(e.ref.period)}`,ey=e=>{let t="primary"===e.serie?"":`  (on ${ee(e.serie)}: i is a bar of that series)`;return`def ${em(e)}(ind, i):
    """${e.custom.source.replace(/"/g,"'")}${t}"""
    return ${function e(t,r,o){switch(t.kind){case"number":return String(t.value);case"negate":return`nneg(${e(t.operand,r,o)})`;case"binary":return`${R[t.op]}(${e(t.left,r,o)}, ${e(t.right,r,o)})`;case"indicator":return M({type:t.type,period:t.period,barsAgo:t.barsAgo,seriesId:o},r,0,!0);case"call":return`${F[t.name]}(${t.args.map(t=>e(t,r,o)).join(", ")})`}}(e.custom.ast,eh,e.ref.seriesId)}`},e_="ATR"===e.mm.trailingStopMode&&e.mm.trailingStopAtrMultiplier>0,ew=e_?`
    ind["_trail_atr"] = ${x.ATR.build(e.mm.trailingStopAtrPeriod)}`:"",ek=eu.map(eg).concat(ef.map(eg)).join("\n")+ew,eS=ef.map(ey).join("\n\n\n"),eT=ea.map((e,t)=>{let o=r[e],i=ec(e),a=i.filter(e=>!e.custom).map(eg).concat(i.filter(e=>e.custom).map(eg)).join("\n");return{cuerpos:i.filter(e=>e.custom).map(ey).join("\n\n\n"),codigo:`def _study_ref${t}(candles):
    # ${ee(e)} = ${ee(o.symbol)} ${o.timeframe}. Its own columns and indicators, on its own bars.
${Z(a,!1)}
    ind = {}
${a}
    return ind`}}),e$=[eS,...eT.map(e=>e.cuerpos)].filter(Boolean).join("\n\n\n"),eE=e$?`

# ── Your own formulas ────────────────────────────────────────────────────────
# Arithmetic over the indicators above. If any one of them is still warming up
# the whole formula is None, and no condition using it fires.

${e$}

`:"",ev=Z(ek+eS,eb),ex=["at",...eo.filter(e=>!e.custom).flatMap(e=>x[e.ref.type].needs)];if(e_&&ex.push(...x.ATR.needs),e$)for(let e of["nadd","nsub","nmul","ndiv","nneg","nabs","nsqrt","nmax","nmin"])e$.includes(`${e}(`)&&ex.push(e);let eI=function(e){let t=new Set,r=e=>{if(t.has(e))return;let o=K.get(e);if(o)for(let i of(t.add(e),o.needs??[]))r(i)};for(let t of e)r(t);return W.filter(e=>t.has(e.name)).map(e=>e.code).join("\n\n\n")}(ex),eO=t?(0,g.provenanceComment)(t,"# ")+"\n":"",eP=function(e,t,r,o,i){let a=new Map,s=new Map,n=new Map,l=(e,t,r,o,i=0,l=e)=>{a.set(e,Math.max(a.get(e)??0,r)),s.set(t,Math.max(s.get(t)??1,o+r)),i>0&&n.set(t,[...n.get(t)??[],{velas:o+r+i,cual:l}])},h=(e,r)=>{let a=O(e);if("CUSTOM"===e.type){let t=(0,p.parseCached)(e.expression??"");if(!t.ok)return;for(let o of t.leaves)h({type:o.type,period:o.period,barsAgo:o.barsAgo,seriesId:e.seriesId},r+o.barsAgo);return}let s=t.get(P(e)),n=`${"primary"===a?"":`${a}: `}${e.type}(${(0,b.componentesEnTexto)(e.type,e.period)??e.period})`;s&&l(s,a,r,V(e.type,e.period,"primary"===a?o:i[a]?.minutes??o),function(e,t){let r=Number.isFinite(t)?Math.max(1,Math.floor(t)):1,o=e=>e>0?Math.ceil(Math.log(1e-4)/Math.log(e)):0,i=e=>o(1-2/(e+1)),a=()=>r>=1e4?[Math.floor(r/1e4)||12,Math.floor(r%1e4/100)||26,r%100||9]:r>=100?[Math.floor(r/100)||12,r%100||26,9]:[12,26,9];switch(e){case"EMA":case"TRIX":return i(r);case"SMMA":case"RSI":case"ADX":return o(1-1/r);case"MACD":return i(Math.max(...a().slice(0,2)));case"MACD_SIGNAL":case"MACD_HIST":{let[e,t,r]=a();return i(Math.max(e,t))+i(r)}case"KELTNER_UPPER":case"KELTNER_LOWER":return i(r>=100&&Math.floor(r/100)||20);case"CHAIKIN_VOL":return i(10);default:return 0}}(e.type,e.period),n)};for(let t of d(e))for(let e of t.conditions){var c;let t="TURNS_UP"===(c=e.op)||"TURNS_DOWN"===c?2:+("CROSS_ABOVE"===c||"CROSS_BELOW"===c||"IS_RISING"===c||"IS_FALLING"===c);h(e.left,e.left.barsAgo+t),B.has(e.op)||"indicator"!==e.right.kind||h(e.right.ref,e.right.ref.barsAgo+t)}return r&&l("_trail_atr","primary",0,V("ATR",e.mm.trailingStopAtrPeriod,o)),{atras:a,ventana:s,memoria:n}}(e,eh,e_,ed.minutes,r),eA=["primary",...ea].flatMap(e=>(eP.memoria.get(e)??[]).filter(t=>t.velas>(e=>{if("primary"===e)return j;let t=Q[r[e].timeframe];return Math.floor(j*t.fetchMinutes/t.minutes)})(e)).map(e=>e.cual));if(eA.length>0)return{ok:!1,missing:[],reason:"An indicator in this strategy needs more history than Hyperliquid keeps. An exponential or Wilder average carries its first value for a long time, and Hyperliquid keeps 5,000 bars of each timeframe: computed on those, it is not the value the backtest computed on the whole history, and the bot would trade on a different number. Use a shorter period and run the backtest again.",detail:[...new Set(eA)].join(", ")};let eB=Math.min(j,Math.max(500,10*(eP.ventana.get("primary")??1),Math.max(0,...(eP.memoria.get("primary")??[]).map(e=>e.velas)))),eL=function(e,t,r,o,i,a){let s;if(0===r.length)return{cabecera:"",importaciones:"",ajustes:"",datos:"",estudios:"",firmaDeBuild:er,alinear:""};let n=e=>Q[e.timeframe],l=r.some(e=>n(e).fetchMinutes!==n(e).minutes),d=(0,$.avisoDeReferencias)(e,"python",i),h=["# REFERENCE SERIES — CHECK BEFORE TRADING","#",...et(`These rules also read other series besides ${e.symbol} ${e.timeframe}. Each is fetched from Hyperliquid under the name set in REFERENCES, below:`,"# ","# "),...r.flatMap(e=>{var t;let r,o,i;return et((r=n(t=e),o="W1"===t.timeframe?", rebuilt here from 1d bars into weeks that start on Monday 00:00 UTC (Hyperliquid's own 1w starts on Thursday)":"MN"===t.timeframe?", rebuilt here from 1d bars into calendar months in UTC (Hyperliquid's own 1M is thirty days)":r.fetchMinutes!==r.minutes?`, rebuilt here from ${r.fetch} bars (Hyperliquid has no ${t.timeframe})`:"",i=t.declaredTimeframe!==t.timeframe?` It was loaded as ${t.declaredTimeframe}, but its bars are ${t.timeframe}, and ${t.timeframe} is what was measured.`:"",`${t.id} → ${t.symbol} ${t.timeframe} → REFERENCES[${JSON.stringify(t.id)}]: coin ${JSON.stringify(t.symbol)}, interval "${r.fetch}"${o}.${i}`),"#   ","#       ")}),"#",...(d?.puntos??[]).flatMap(e=>et(e,"# - ","#   ")),`# ${"─".repeat(77)}`].join("\n")+"\n",c=r.map(e=>{let t=n(e);return`    ${JSON.stringify(e.id)}: {"coin": ${JSON.stringify(e.symbol)}, "timeframe": ${JSON.stringify(e.timeframe)}, "minutes": ${t.minutes}, "fetch": "${t.fetch}", "fetch_minutes": ${t.fetchMinutes}},`}).join("\n"),u=r.filter(e=>Number.isFinite(e.lastClose)&&Number.isFinite(e.lastTime)),f=`


${(s="# ── What else it reads ")+"─".repeat(Math.max(3,79-[...s].length))}
# The other series these rules read: see REFERENCE SERIES at the top. Each is
# fetched from Hyperliquid's main network once per new bar of the chart. \`coin\`
# is the name Hyperliquid lists the market under: change it if Hyperliquid
# calls it something else. Leave the rest alone. The timeframe is part of the
# strategy, and \`fetch\` is how this file gets it from Hyperliquid.
PRIMARY_MINUTES = ${t}     # the chart's own bar, to know when each one closes
REFERENCES = {
${c}
}
# Bars of each series to fetch: enough for its longest indicator to warm up.
REF_BARS = {${r.map(e=>{let t,r,o;return`${JSON.stringify(e.id)}: ${r=Math.floor(j*(t=n(e)).fetchMinutes/t.minutes),o=Math.max(0,...(a.memoria.get(e.id)??[]).map(e=>e.velas)),Math.max(500,Math.min(Math.max(10*(a.ventana.get(e.id)??1),o),r))}`}).join(", ")}}
# The last bar of each series as it was measured, to check at start that the
# market fetched is that one. Delete a line to skip its check.
MEASURED = {${0===u.length?"}":`
${u.map(e=>`    ${JSON.stringify(e.id)}: {"time": ${Math.trunc(e.lastTime)}, "close": ${C(e.lastClose)}},`).join("\n")}
}`}`,p=l?`


def bucket_start(t, minutes):
    """The start of the bar \`t\` falls in, cut as the backtest cuts them: a week
    from Monday 00:00 UTC, a month from the 1st, and the rest counted from the
    epoch, which lands them on the hour and on the day."""
    if minutes == 10_080:
        day = t // 86_400_000
        return (day - (day + 3) % 7) * 86_400_000
    if minutes == 43_200:
        g = time.gmtime(t // 1000)
        return calendar.timegm((g.tm_year, g.tm_mon, 1, 0, 0, 0)) * 1000
    return t // (minutes * 60_000) * (minutes * 60_000)


def resample(rows, minutes):
    """Folds finer bars into \`minutes\` bars, as the backtest folds them: the
    first open, the last close, the extremes and the summed volume, stamped
    with the start of the bar.

    The first bar is dropped unless its first row opened where the bar opens.
    The window asked for rarely starts on a Monday or on the 1st, and a week
    built from its last three days is not the week the backtest read.
    """
    out = []
    first = None
    for r in rows:
        t = int(r["t"])
        start = bucket_start(t, minutes)
        if out and out[-1]["t"] == start:
            bar = out[-1]
            bar["h"] = max(bar["h"], float(r["h"]))
            bar["l"] = min(bar["l"], float(r["l"]))
            bar["c"] = float(r["c"])
            bar["v"] += float(r["v"])
            continue
        if first is None:
            first = t
        out.append({"t": start, "o": float(r["o"]), "h": float(r["h"]), "l": float(r["l"]),
                    "c": float(r["c"]), "v": float(r["v"])})
    if out and first != out[0]["t"]:
        out.pop(0)
    return out`:"",b=`


def bar_close(t, minutes):
    """When the bar that opened at \`t\` closes, in epoch milliseconds.

    A month closes on the 1st of the next month, in UTC, however long it was.
    Everything else closes its length after it opened: a week, seven days after
    its Monday. It is the backtest's own definition, and the two must agree:
    counting thirty days for a 31-day month would read it a day before it
    ended.
    """
    if minutes >= 40_320:
        g = time.gmtime(t // 1000)
        year, month = (g.tm_year + 1, 1) if g.tm_mon == 12 else (g.tm_year, g.tm_mon + 1)
        return calendar.timegm((year, month, 1, 0, 0, 0)) * 1000
    return t + minutes * 60_000${p}


def align(times, minutes, ref_times, ref_minutes):
    """For each bar of the chart, the index of the last bar of another series
    that had CLOSED when that bar closed, or -1 while none had.

    Close against close, never open against open. By opening times, at 01:00
    the daily bar that opened at midnight would count as the last one, and its
    close is tonight's: the rule would know how the day ends twenty-three hours
    before it does. The backtest reads closes, and so does this.
    """
    ref_closes = [bar_close(t, ref_minutes) for t in ref_times]
    return [bisect.bisect_right(ref_closes, bar_close(t, minutes)) - 1 for t in times]


def at_ref(series, pos, i, shift):
    """The value of another series for chart bar \`i\`, \`shift\` bars back ALONG
    THAT SERIES: "the daily close two days ago", not "the daily close as it
    stood two hours ago". None while none of its bars had closed."""
    if pos is None or i < 0 or i >= len(pos) or pos[i] < 0:
        return None
    return at(series, pos[i] - shift)


def fetch_reference(sid, until):
    """The bars of another series that had CLOSED by \`until\`, the close of the
    chart's last closed bar.

    Not "all but the last row", which is how the chart's own bars are cut.
    Fetched a little after that close, a finer series already has bars that
    closed later, and a coarser one has a bar still forming: each bar is kept
    only if it had closed by \`until\`. The window is counted back from \`until\`
    too, not from now, so it always reaches back to the bars the rules read.
    """
    spec = REFERENCES[sid]
    now = int(time.time() * 1000)
    span = spec["minutes"] * 60_000 * REF_BARS[sid]
    body = json.dumps({
        "type": "candleSnapshot",
        "req": {"coin": spec["coin"], "interval": spec["fetch"], "startTime": until - span, "endTime": now},
    }).encode()
    req = urllib.request.Request(DATA_URL, data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        rows = sorted(json.load(r) or [], key=lambda c: int(c["t"]))${l?`
    if spec["fetch_minutes"] != spec["minutes"]:
        rows = resample(rows, spec["minutes"])`:""}
    return [c for c in rows if bar_close(int(c["t"]), spec["minutes"]) <= until]


def stopped_trading(bars, minutes, until):
    """When its last closed bar closed, if that is too long before \`until\` for
    a market that still trades; else None."""
    last = bar_close(int(bars[-1]["t"]), minutes)
    return last if until - last > stale_after(minutes) else None


def wrong_market(sid, bars):
    """Is this plainly another market from the one measured? The reason, or None.

    The same bar is compared when Hyperliquid still has it: a close more than
    ten per cent away is another market. Otherwise only the scale can be
    compared, and a price twenty times away is another market too — the S&P 500
    near 6,600 is not SPX, a memecoin near half a dollar.
    """
    seen = MEASURED.get(sid)
    if not seen or not (seen["close"] > 0):
        return None
    same = [float(b["c"]) for b in bars if int(b["t"]) == seen["time"]]
    here = same[0] if same else float(bars[-1]["c"])
    limit = 1.1 if same else 20.0
    if here > 0 and 1 / limit <= here / seen["close"] <= limit:
        return None
    when = time.strftime("%Y-%m-%d", time.gmtime(seen["time"] // 1000))
    if same:
        return f"its bar of {when} closed at {here:g} here and at {seen['close']:g} in the file measured"
    return f"it trades near {here:g} here, and the file measured last closed at {seen['close']:g} on {when}"


def check_references():
    """Is every other series these rules read on Hyperliquid, still trading, and
    the market that was measured? True to go on.

    A market it does not list does not come back empty: the request fails (a
    currency pair such as EURUSD answers HTTP 500). Left to the main loop, that
    would print a warning on every poll, forever, and the bot would never trade
    and never say why. So each one is asked for once, here, and the bot stops
    with the reason.
    """
    now = int(time.time() * 1000)
    for sid, spec in REFERENCES.items():
        try:
            bars = fetch_reference(sid, now)
            why = "none had closed"
        except Exception as e:
            bars, why = [], str(e)
        if not bars:
            print(f'Hyperliquid gave no {spec["fetch"]} bars for "{spec["coin"]}" ({why}).', file=sys.stderr)
            print(f'  These rules also read {sid}: {spec["coin"]} {spec["timeframe"]}. If Hyperliquid lists '
                  f'that market under another name, set its "coin" in REFERENCES near the top of this '
                  f'file. Stopping: without it the conditions that read it can never hold.', file=sys.stderr)
            return False
        halted = stopped_trading(bars, spec["minutes"], now)
        wrong = wrong_market(sid, bars)
        if halted is not None or wrong is not None:
            said = (f"its last {spec['timeframe']} bar closed on "
                    f"{time.strftime('%Y-%m-%d', time.gmtime(halted // 1000))}, so it has stopped trading"
                    if halted is not None else wrong)
            print(f'"{spec["coin"]}" on Hyperliquid is not the {sid} these rules were measured on: {said}.',
                  file=sys.stderr)
            print(f'  Set its "coin" in REFERENCES near the top of this file to the market that was measured. '
                  f'Stopping.', file=sys.stderr)
            return False
        print(f'  also reads {sid}: {spec["coin"]} {spec["timeframe"]}, {len(bars)} closed bars, '
              f'last close {float(bars[-1]["c"]):g}')
    return True


def references_fresh(refs, ind, i, until):
    """What each other series can say on this bar. False if one has stopped
    trading: its rules would read a market that is no longer there, and nothing
    new is opened until it moves again."""
    fresh = True
    for sid, spec in REFERENCES.items():
        j = ind["_pos:" + sid][i]
        if j < 0:
            print(f"  {sid}: no {spec['coin']} {spec['timeframe']} bar had closed yet; "
                  f"the conditions that read it are false")
        elif any(v[j] is None for k, v in ind.items()
                 if k.startswith(sid + ":") and ":ind_custom_" not in k):
            print(f"  {sid}: {spec['coin']} {spec['timeframe']} has too little history yet "
                  f"for its indicators; the conditions that read them are false")
        if not refs[sid] or stopped_trading(refs[sid], spec["minutes"], until) is not None:
            print(f"  {sid}: {spec['coin']} {spec['timeframe']} has stopped printing bars; "
                  f"no new trades until it does", file=sys.stderr)
            fresh = False
    return fresh`,m=`def build(candles, refs=None):
    """The indicators these rules need, computed once.

    \`refs\` holds, by name, the bars of each other series the rules read, as
    fetch_reference returns them. Their indicators are computed on their own
    bars, and \`_pos:<name>\` says which of those bars each bar of the chart may
    read: the last one that had closed when it closed.
    """
    refs = refs or {}
    missing = [sid for sid in REFERENCES if sid not in refs]
    if missing:
        raise ValueError(f"these rules also read {', '.join(missing)}, and no bars were given for it")`,g=r.map((e,t)=>`
    ind.update(_study_ref${t}(refs[${JSON.stringify(e.id)}]))
    ind[${JSON.stringify(`_pos:${e.id}`)}] = align(times, PRIMARY_MINUTES, [int(c["t"]) for c in refs[${JSON.stringify(e.id)}]], REFERENCES[${JSON.stringify(e.id)}]["minutes"])`).join("");return{cabecera:h,importaciones:"import bisect\nimport calendar\n",ajustes:f,datos:b,estudios:o.join("\n\n\n")+"\n\n\n",firmaDeBuild:m,alinear:g}}(e,ed.minutes,ep,eT.map(e=>e.codigo),r,eP),eN=function(e,t){let r=e=>"number"==typeof e&&Number.isFinite(e)&&e>0;if(t&&r(t.pipSize)&&r(t.unitsPerLot)&&("quote"===t.accountSide||"base"===t.accountSide))return{pip:String(t.pipSize),conocido:!0,unidades:t.unitsPerLot,lado:t.accountSide,techo:r(t.maxLeverage)?String(t.maxLeverage):"math.inf           # the file you measured recorded none"};let o="None               # not known here: read from Hyperliquid at start";if((0,c.looksLikeCurrencyPair)(e)){let t=(0,c.forexSpecFromSymbol)(e);return{pip:String(t.pipSize),conocido:!0,unidades:t.unitsPerLot,lado:t.accountSide,techo:o}}let i=(0,c.contratoConocido)(e);return i?{pip:String(i.pipSize),conocido:!0,unidades:i.unitsPerLot,lado:i.accountSide,techo:o}:{pip:"1.0  # adjust to the instrument's tick if it is not five significant digits",conocido:!1,unidades:1,lado:"quote",techo:o}}(e.symbol,o.instrumento),eM=q(e),eD="MARKET"!==eM.kind,eC=(0,s.llevaCorteDeCuenta)(e.mm),eR="FIXED_LOT"===e.sizing?"FIXED_LOT":"RISK_PERCENT"===e.sizing?"RISK_PERCENT":"KELLY",eF=e.mm.maxBarsInTrade??0,eU=e.mm.maxMinutesInTrade??0,eH=e.mm.closeAtHourUtc??null,eW=(a=(i=e.symbol).indexOf(":"))>0?i.slice(0,a):"",eK=ed.minutes>60||ep.some(e=>e.minutes>60)||/"SESSION_/.test(JSON.stringify(d(e))),eX=function(e,t,r,o,i,a){let s=5,n=(e,t)=>["#",...et(t,`# ${++s}. `,"#    ")],l=e=>et(e,"#    - ","#      "),d=[];if("MARKET"!==t.kind){let e=Math.max(0,t.expiryBars),r="STOP"===t.kind?"above":"below",o="STOP"===t.kind?"below":"above";for(let i of(d.push(...n(6,`HOW IT ENTERS: not at the market, but with a ${t.kind} order ${t.offsetPips} pips from the close of the bar that signals — ${r} it to buy, ${o} it to sell — that may fill on the next bar`+(e>0?` and the ${e} after it`:"")+", and is then cancelled. While it waits, no new signal is read, as in the backtest. Its stop and target are measured from where it fills, and they are live on the bar it fills on. Dry, it fills when a closed bar reaches the level: at the level, or at that bar's open when it opened beyond it, as below. Live, it rests at Hyperliquid with its stop and target attached, so they are on the book the moment it fills; if it fills elsewhere than its price, they move to that fill within seconds. What the exchange cannot copy is said here rather than hidden:")),[..."STOP"===t.kind?["A stop order triggers on Hyperliquid's MARK price. The backtest read the traded highs and lows of the bars."]:[],"When the price jumps past a waiting order while trading, the backtest filled it at the level. A stop that gaps fills at the market, beyond the level; a limit fills at the level or better. After a gap in the bars, and on the bar right after the order goes out, the backtest fills it at the bar's open, as the exchange does.","STOP"===t.kind?"If the price is already at or past the level when the order goes out, it has been touched: the bot enters at the market at once, which is what a stop becomes when touched. The backtest fills it at that bar's open.":"If the price is already past the level when the order goes out, the limit fills at once, at the level or better. The backtest fills it at that bar's open.","It looks a couple of seconds after each bar closes. A fill before that look counts on the bar that just closed; one after it, on the next bar. On its last bar, the order is cancelled at that look, and a fill that beats the cancel is closed again at the market, because the backtest never took it.","Hyperliquid does not refuse an order for resting too close to the price, as some forex brokers do. If it refuses the order with its stop and target attached, the bot sends it alone, watches it every few seconds, and puts the two on the moment it fills. It says so when that happens."]))d.push(...l(i))}let h=1===o.unidades?"one unit of the coin":`${o.unidades} units of the coin`,c=`capped at what ${u.DEFAULT_LEVERAGE}:1 can margin (or the venue's own ceiling, if lower)`,f="Live, the account is what Hyperliquid says it is worth before each entry; dry, it is the starting balance plus the trades so far. Hyperliquid then takes the size in the coin's own step. A few coins trade in whole units or tenths, coarser than 0.01 lot: there the size sent is the nearest one it takes, never the larger on a tie, and each order where that is not the backtest's size says so.",p="FIXED_LOT"===r?`SIZE: ${e.lotSize} lot a trade, ${c}, as the backtest sized it. One lot is ${h}. ${f}`:"RISK_PERCENT"===r?`SIZE: the lots at which the stop, if hit, loses ${e.risk.riskPerTradePct}% of the account, rounded to 0.01 lot and ${c}, as the backtest sized it. One lot is ${h}. ${f}`:`SIZE: for its first 20 trades, the lots at which the stop, if hit, loses ${e.risk.riskPerTradePct}% of the account; from then on, the Kelly fraction of this bot's own closed trades (at least 1%, at most 25%) instead of that percentage. Rounded to 0.01 lot and ${c}, as the backtest sized it. One lot is ${h}. ${f} The running tally Kelly needs is kept, live, in a file next to this one, so a restart does not forget it. It counts P&L gross of fees and funding; the backtest counted it net of whatever costs it was given.`;d.push(...n(7,p));let b=[],m=e.mm.maxBarsInTrade??0,g=e.mm.maxMinutesInTrade??0;m>0&&b.push(`after ${m} bars`),g>0&&b.push(`after ${g} minutes, counted between bar openings`),b.length>0&&d.push(...n(8,`TIME EXITS: it closes at the market ${b.join(", or ")} — at a bar's close, and only if the stop, the target and the exit rule have not closed it first, which is the order the backtest checks them in. Bars are counted along Hyperliquid's bars, as the backtest counted the file's`+("MARKET"===t.kind?", from the bar that signalled the entry":"")+". The order fills at Hyperliquid's next price, a few seconds after that close, and the backtest fills it at the next bar's first price, as it does the exit rule's."));let y=null!=e.mm.closeAtHourUtc&&Number.isInteger(e.mm.closeAtHourUtc)&&e.mm.closeAtHourUtc>=0&&e.mm.closeAtHourUtc<=23?e.mm.closeAtHourUtc:null,_=z(e.mm.closeOnFridayHourUtc);return(null!==y||"None"!==_)&&d.push(...n(0,`THE CLOSING WINDOW: it closes ${[null!==y?`before ${y}:00 UTC every day`:"","None"!==_?`on Friday before ${_}:00 UTC, opening nothing until Monday`:""].filter(Boolean).join(", and ")}. When a bar closes, the bot reads the bar that starts then, on its own clock and length: if it reaches that hour, what is open closes at the market, nothing new opens and a waiting order comes off, as in the backtest. On 1h bars that is the bar that opens at that hour; on 4h or daily bars, the bar that holds it, so the trade closes at its open, before the hour; on daily bars every bar reaches every hour, and the closing hour leaves the bot without trades. Hyperliquid trades round the clock: the window is there for the strategy, not for a closed market.`)),a&&d.push(...n(0,"CLOCK: Hyperliquid cuts every bar in UTC, and this bot rebuilds the ones it has to (weeks, months, 3 and 6 hours) in UTC too. If the history the backtest measured came from a broker on its server time (GMT+2 or GMT+3 is common), its bars of several hours, its days and weeks, and the previous day's session levels were cut at other hours, and this bot reads different bars from the ones that were measured. Measure on Hyperliquid's own history, or on a file in UTC.")),d.push(...n(9,`TIMING: it wakes two seconds after each ${i}-minute bar closes, reads it and acts. The backtest decides at the close too, and fills what it sends at the market then — `+("MARKET"===t.kind?"an entry, ":"")+"a close by the exit rule or the clock, a stop moved past the price — at the next bar's first price, which is where an order sent then fills. What remains between the two is Hyperliquid publishing the bar and a handful of requests: usually a few seconds, more when the exchange is slow. A bar in which nothing traded has no row on Hyperliquid until something does; the bot counts it closed by the clock, flat at the last price, which is how Hyperliquid fills it in afterwards — so keep the computer's clock synchronised. If it was not looking when bars closed (asleep, offline, stopped), it goes through each of them in order when it is back, managing the trade as it would have, and a trade the exchange closed meanwhile is booked on the bar and at the price it closed. It opens a trade only on the bar that has just closed, and only within two minutes of its close: never late, on a signal whose moment has passed. Restarted, it goes on from the last bar the previous run handled.")),d.join("\n")+"\n"}(e,eM,eR,eN,ed.minutes,eK);return{ok:!0,code:`#!/usr/bin/env python3
# ${U=e.name.replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"strategy",`${U.toLowerCase()}_hyperliquid.py`}
# ${e.name} — ${e.symbol} ${e.timeframe}
# Generated by BotFactoryFX — www.botfactoryfx.com
${eO}#
# ─────────────────────────────────────────────────────────────────────────────
# READ THIS BEFORE YOU RUN IT
#
# 1. It starts DRY. It sends no order at all until you set BFX_LIVE=1, and even
#    then it starts on the test network. Leave it running dry for a few days and
#    compare its signals against the backtest before risking anything. Prices
#    always come from Hyperliquid's main network, dry or live: the test
#    network's candles are not the market's. Only orders, and the account reads
#    that go with them, use the test network until you set BFX_MAINNET=1.
#
# 2. The key is read from the environment and is never written in here:
#        export HL_ACCOUNT_ADDRESS=0x...      # your address
#        export HL_SECRET_KEY=0x...           # the API wallet's key
#    And, if you want to hear from it when you are away (the account cut-off,
#    an entry that did not fill, a stop that did not rest), the same way:
#        export BFX_TELEGRAM_TOKEN=...        # a bot made with @BotFather
#        export BFX_TELEGRAM_CHAT=...         # your chat with it
#    or by e-mail: BFX_MAIL_TO, BFX_SMTP_HOST, BFX_SMTP_PORT (587),
#    BFX_SMTP_USER and BFX_SMTP_PASSWORD.
#
# 3. USE AN API WALLET, not your account key. Hyperliquid lets you create one
#    that **can trade but cannot withdraw funds**. That is the difference
#    between an expensive mistake and a total one. Create it under API.
#
# 4. It holds ONE position at a time, because that is what the backtest
#    measured. The stop and the target are sent with the entry and rest on the
#    exchange, so they fill whether or not this program is still running. If
#    Hyperliquid refuses or loses one of those requests, it is sent again every
#    few seconds until it rests.${eD?`
#    With one exception, the entry that waits (point 6): if Hyperliquid refuses
#    its stop and target attached to it, it rests alone, and they go on only
#    when this program sees it fill. Stop the program with such an entry
#    resting and the trade it opens has no stop until this runs again. It says
#    so when you stop it.`:""}
#
# 5. This is not advice and nobody guarantees anything. The backtest that
#    produced these rules measured the past; the market need not repeat it.
${eX}# ─────────────────────────────────────────────────────────────────────────────
${eL.cabecera}
${eL.importaciones}import json
import math
import os
import sys
import time
import urllib.parse
import urllib.request

# ── What it trades ───────────────────────────────────────────────────────────
COIN = ${JSON.stringify(e.symbol)}
DEX = ${JSON.stringify(eW)}${eW?"                     # a HIP-3 market: its own deployer's book":"                       # the main book"}
INTERVAL = ${JSON.stringify(ed.interval)}
BAR_MINUTES = ${ed.minutes}
BAR_MS = BAR_MINUTES * 60_000
${function(e){let t=e.risk,r=(0,s.modoDelStop)(t);if("PIPS"===r)return`STOP_LOSS_PIPS = ${t.stopLossPips}
TAKE_PROFIT_PIPS = ${t.takeProfitPips}`;let o="ATR"===r?`times the ATR(${Math.max(1,Math.floor(t.stopAtrPeriod??14))}) of the signal bar`:"percent of the entry price";return`STOP_MODE = ${JSON.stringify(r)}
STOP_LOSS_FACTOR = ${C(t.stopLossFactor??0)}        # ${o}
TAKE_PROFIT_FACTOR = ${C(t.takeProfitFactor??0)}      # ${o}
# In pips: measured when each entry is decided (set_distances) and kept for
# its trade, as the backtest measures them on the signal bar.
STOP_LOSS_PIPS = 0.0
TAKE_PROFIT_PIPS = 0.0`}(e)}
STARTING_BALANCE = ${e.startingBalance}

# The pip size the backtest used. Fixed on purpose: if the price moves by an
# order of magnitude, the stop has to keep meaning what it meant when it was
# measured.
PIP_SIZE = ${eN.pip}
${eN.conocido?"PIP_IS_KNOWN = True       # the one the backtest measured with: never re-derived from the price":"PIP_IS_KNOWN = False      # a guess: checked against the price at start (check_pip)"}
${eD?`
# ── How it enters ────────────────────────────────────────────────────────────
# Not at the market: an order left waiting, as the backtest entered. See HOW IT
# ENTERS at the top. Part of the strategy — change one and you trade another.
ENTRY_KIND = ${JSON.stringify(eM.kind)}             # STOP: beyond the close, with the move. LIMIT: against it
ENTRY_OFFSET_PIPS = ${C(eM.offsetPips)}         # how far from the signal bar's close it rests
ENTRY_EXPIRY_BARS = ${C(eM.expiryBars)}         # bars it may wait after the next one; 0 = the next bar only
`:""}
# ── How much it trades ───────────────────────────────────────────────────────
# Sized the way the backtest sized every trade: see SIZE at the top.
SIZING = ${JSON.stringify(eR)}         # FIXED_LOT, RISK_PERCENT or KELLY
LOT = ${e.lotSize}                     # FIXED_LOT: lots per trade, as the backtest counted them
RISK_PER_TRADE_PCT = ${e.risk.riskPerTradePct}      # RISK_PERCENT, and KELLY until it has 20 trades
UNITS_PER_LOT = ${eN.unidades}             # units of ${e.symbol} in one lot, as the backtest counted them
ACCOUNT_SIDE = ${JSON.stringify(eN.lado)}        # "quote": the price is in dollars; "base": the lot is
LEVERAGE = ${u.DEFAULT_LEVERAGE}                 # the account leverage the backtest capped each size at
VENUE_MAX_LEVERAGE = ${eN.techo}

# ── How the trade is managed ─────────────────────────────────────────────────
# The same numbers the backtest ran with. Change one and you are trading a
# strategy nobody measured.
BREAK_EVEN_PIPS = ${e.mm.breakEvenPips}        # move the stop to entry after this much profit; 0 = off
TRAILING_MODE = ${JSON.stringify(e.mm.trailingStopMode)}
TRAILING_PIPS = ${e.mm.trailingStopPips}          # FIXED_PIPS mode; 0 = off
TRAILING_ATR_PERIOD = ${e.mm.trailingStopAtrPeriod}
TRAILING_ATR_MULT = ${e.mm.trailingStopAtrMultiplier}     # ATR mode: distance = ATR(period) x multiplier
MAX_DAILY_LOSS_PCT = ${e.mm.maxDailyLossPct}      # stop opening for the day after losing this much; 0 = off
MAX_TRADES_PER_DAY = ${e.mm.maxTradesPerDay}      # 0 = unlimited
MAX_BARS_IN_TRADE = ${C(eF)}       # close at the close of the bar this many bars after entry; 0 = off
MAX_MINUTES_IN_TRADE = ${C(eU)}    # ... this many minutes after it, between bar opens; 0 = off
CLOSE_AT_HOUR_UTC = ${null===eH?"None":C(eH)}    # before this UTC hour, at the first price of the bar that reaches it; None = off
CLOSE_ON_FRIDAY_HOUR_UTC = ${z(e.mm.closeOnFridayHourUtc)}    # on Friday before this UTC hour (or at the first weekend bar), and no new trade until Monday; None = off
TRADE_FROM_HOUR_UTC = ${G(e)?.desde??"None"}    # new trades only on the signal of a bar opening in [from, to), UTC; None = any hour
TRADE_TO_HOUR_UTC = ${G(e)?.hasta??"None"}${eC?`

# ── The account cut-off ──────────────────────────────────────────────────────
# Once it trips, this bot opens nothing more — and keeps it in its state file,
# so a restart does not undo it — until you set KILL_SWITCH_RESET = True for
# one start. Measured on the closed balance, as in the backtest, and checked
# when the bot is flat, so nothing is open or waiting when it trips.
KILL_MAX_DRAWDOWN_PCT = ${e.mm.killMaxDrawdownPct??0}          # the balance's fall from its peak, %, that trips it; 0 = off
KILL_MAX_CONSECUTIVE_LOSSES = ${e.mm.killMaxConsecutiveLosses??0}    # losing trades in a row that trip it; 0 = off
KILL_MAX_WEEKLY_LOSS_PCT = ${e.mm.killMaxWeeklyLossPct??0}       # this UTC week's loss (from Monday 00:00), % of its opening balance; 0 = off
KILL_SWITCH_RESET = False             # True: forget a tripped cut-off when the bot starts, then set it back`:""}

# One position at a time. The strategy carries a maximum of ${e.risk.maxOpenPositions}, but the
# backtest that judged these rules never held more than one — it opens only when
# flat — so a bot that stacked entries would be running a strategy whose results
# you have not seen. Hyperliquid agrees from the other side: perpetuals net, so
# a second entry on ${e.symbol} would not be a second position, it would be a
# bigger one, with the first trade's stop sized for half of it.

LIVE = os.environ.get("BFX_LIVE") == "1"
MAINNET = os.environ.get("BFX_MAINNET") == "1"
ADDRESS = os.environ.get("HL_ACCOUNT_ADDRESS", "")
SECRET = os.environ.get("HL_SECRET_KEY", "")
# What needs you goes to this window and, when these are set, to Telegram and
# by e-mail (see notify). From the environment, like the key; unset, it only
# prints. Telegram: a bot from @BotFather and your chat's id.
TELEGRAM_TOKEN = os.environ.get("BFX_TELEGRAM_TOKEN", "")
TELEGRAM_CHAT = os.environ.get("BFX_TELEGRAM_CHAT", "")
MAIL_TO = os.environ.get("BFX_MAIL_TO", "")
SMTP_HOST = os.environ.get("BFX_SMTP_HOST", "")
SMTP_PORT = int(os.environ.get("BFX_SMTP_PORT", "") or 587)
SMTP_USER = os.environ.get("BFX_SMTP_USER", "")
SMTP_PASSWORD = os.environ.get("BFX_SMTP_PASSWORD", "")
_notified = {}


def notify(text, key=None):
    """Says it here, and to Telegram and by e-mail when they are set up above.

    Only for what needs someone: the account cut-off, an entry that did not
    fill, a stop or a target that did not rest. One that repeats (key) goes
    out once an hour; the rest of the time it is only printed. A message that
    cannot go out is said here and does not stop the bot.
    """
    print(text, file=sys.stderr)
    if key is not None:
        if time.time() - _notified.get(key, 0) < 3600:
            return
        _notified[key] = time.time()
    if TELEGRAM_TOKEN and TELEGRAM_CHAT:
        try:
            data = urllib.parse.urlencode({"chat_id": TELEGRAM_CHAT, "text": f"BotFactoryFX \xb7 {text}"}).encode()
            req = urllib.request.Request(f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/sendMessage", data=data)
            with urllib.request.urlopen(req, timeout=10) as answer:
                answer.read()
        except Exception as e:
            print(f"  the Telegram message did not go out ({e})", file=sys.stderr)
    if MAIL_TO and SMTP_HOST:
        try:
            import smtplib
            from email.message import EmailMessage
            msg = EmailMessage()
            msg["Subject"] = f"BotFactoryFX {COIN}"
            msg["From"] = SMTP_USER or MAIL_TO
            msg["To"] = MAIL_TO
            msg.set_content(text)
            with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=10) as smtp:
                smtp.starttls()
                if SMTP_USER:
                    smtp.login(SMTP_USER, SMTP_PASSWORD)
                smtp.send_message(msg)
        except Exception as e:
            print(f"  the e-mail did not go out ({e})", file=sys.stderr)


# Prices from the main network always: see point 1. Orders, and the account
# reads that go with them, from the network they are sent to.
DATA_URL = "https://api.hyperliquid.xyz/info"
INFO_URL = "https://api.hyperliquid.xyz/info" if MAINNET else "https://api.hyperliquid-testnet.xyz/info"
CHART_BARS = ${eB}         # bars fetched: enough for the slowest indicator to forget where it started
WARMUP = {${[...eP.atras].map(([e,t])=>`${JSON.stringify(e)}: ${t}`).join(", ")}}
CLOSE_DELAY_SECONDS = 2   # how long after a bar's close it looks
RETRY_SECONDS = 5         # how often it looks again while a bar is late
POLL_SECONDS = 30         # ... once it is more than two minutes late
ENTRY_WINDOW_SECONDS = 120   # a signal read later than this after its bar closed is not traded
STATE_FILE = os.path.splitext(os.path.abspath(__file__))[0] + (".mainnet" if MAINNET else ".testnet") + ".state.json"${eL.ajustes}


# ── Data ─────────────────────────────────────────────────────────────────────
def fetch_candles(limit=CHART_BARS):
    """Closed bars, from the main network's public API. Reading needs no key.

    A bar is closed when its time is up, not when the next one has a row.
    Hyperliquid writes a bar's row at its first trade, and a bar in which
    nothing traded gets one only when something trades later — flat, at the
    last price, with n = 0 (211 of 211 such minutes of xyz:PALLADIUM, 13 of 13
    of its hours, on 19-09-2026). Until 19-09-2026 this dropped the last row as
    the live bar whatever its time: on a quiet market that was a bar that had
    closed an hour before, and the bot waited for the next trade — sixty-eight
    minutes once on PALLADIUM — and then handled only the newest bar, so a
    third of the 15-minute bars of xyz:URNM were never handled at all.

    So the live bar is the one whose time is not up, and a bar that closed
    with no row is written here as Hyperliquid will write it: flat at the last
    close. That is the bar the backtest reads in the history, and it is read
    at its close.
    """
    now = int(time.time() * 1000)
    span = ${ed.minutes} * 60_000 * limit
    body = json.dumps({
        "type": "candleSnapshot",
        "req": {"coin": COIN, "interval": INTERVAL, "startTime": now - span, "endTime": now},
    }).encode()
    req = urllib.request.Request(DATA_URL, data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        rows = sorted(json.load(r) or [], key=lambda c: int(c["t"]))
    bars = [c for c in rows if int(c["t"]) + BAR_MS <= now]
    if bars:
        last = bars[-1]
        t = int(last["t"]) + BAR_MS
        # Not forever: a market that stopped trading does not print flat bars
        # for weeks. check_chart() stops on that at start.
        while t + BAR_MS <= now and t - int(last["t"]) <= stale_after(BAR_MINUTES):
            c = last["c"]
            bars.append({"t": t, "T": t + BAR_MS - 1, "o": c, "h": c, "l": c, "c": c, "v": "0", "n": 0,
                         "filled": True})
            t += BAR_MS
    return bars


def stale_after(minutes):
    """How long a market may go without a new closed bar before it counts as
    stopped: three of its bars, and never less than two days."""
    return max(3 * minutes * 60_000, 2 * 86_400_000)


def check_chart():
    """Does Hyperliquid have the market this trades, and is it still trading?
    True to go on.

    A market it does not list does not come back empty: the request fails (a
    currency pair such as EURUSD answers HTTP 500), and the loop would print
    that warning on every poll, forever, and never say why. One it delisted
    still answers, with bars that stopped months ago. Both stop here, with the
    reason.
    """
    try:
        bars = fetch_candles()
        why = "none had closed"
    except Exception as e:
        bars, why = [], str(e)
    if not bars:
        print(f'Hyperliquid gave no {INTERVAL} bars for "{COIN}" ({why}): it does not list that '
              f'market, or it stopped trading it long ago.', file=sys.stderr)
        print(f'  Set COIN near the top of this file to the name Hyperliquid lists the market '
              f'under. Stopping: there is nothing here to trade.', file=sys.stderr)
        return False
    # The last bar with a row of its own: a flat one written in by
    # fetch_candles() says nothing about whether the market still trades.
    real = [b for b in bars if not b.get("filled")]
    last_close = int(real[-1]["t"]) + BAR_MS
    if int(time.time() * 1000) - last_close > stale_after(BAR_MINUTES):
        print(f'The last {INTERVAL} bar of "{COIN}" closed on '
              f'{time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime(last_close // 1000))}: Hyperliquid '
              f'has stopped trading it. Stopping.', file=sys.stderr)
        return False
    return True


def check_warmup(candles, ind, refs=None):
    """Does every indicator the rules read have a value on the last closed bar?
    True to go on.

    One still warming up is None, and a rule that reads None is false — which
    in a none-of block means the block holds, and the bot would enter on every
    bar. Waiting does not cure it: Hyperliquid keeps a fixed amount of history,
    so an indicator longer than that never warms. WARMUP says how far back the
    rules read each one.
    """
    short = []
    for name, back in WARMUP.items():
        values = ind.get(name)
        if values is None:
            continue
        sid = name.split(":", 1)[0] if ":" in name else None
        have = len(refs[sid]) if sid else len(candles)
        first = next((k for k, v in enumerate(values) if v is not None), None)
        if first is None or first > have - 1 - back:
            short.append(f"{name} ({have} bars)")
    if short:
        print("Not enough history on Hyperliquid for: " + ", ".join(short) + ".", file=sys.stderr)
        print("  Those indicators never get a value here, so the conditions that read them are "
              "always false, and a none-of block would enter on every bar. Stopping.", file=sys.stderr)
        return False
    return True${eL.datos}


# ── Indicators, ported from the BotFactoryFX engine ──────────────────────────
# Only the ones these rules use. The formulas are the engine's, not the
# textbook's: where one departs from the book the comment says so and it is not
# corrected, because it is the one that produced the numbers you judged.

${eI}


# ── Comparisons ──────────────────────────────────────────────────────────────
# An indicator that has not warmed up yet is None, and any comparison against
# None is false. A value is never guessed: that is what the engine does, and it
# is what stops the bot trading on a moving average that does not exist yet.

def gt(a, b): return a is not None and b is not None and a > b
def lt(a, b): return a is not None and b is not None and a < b
def ge(a, b): return a is not None and b is not None and a >= b
def le(a, b): return a is not None and b is not None and a <= b
def eq(a, b): return a is not None and b is not None and abs(a - b) < 1e-9


def crossed(a_prev, b_prev, a_now, b_now, upward):
    if None in (a_prev, b_prev, a_now, b_now):
        return False
    if upward:
        return a_prev <= b_prev and a_now > b_now
    return a_prev >= b_prev and a_now < b_now


def turned(before, prev, now, upward):
    if None in (before, prev, now):
        return False
    if upward:
        return prev <= before and now > prev
    return prev >= before and now < prev

${eE}

# ── The rules ────────────────────────────────────────────────────────────────
${eL.estudios}${eL.firmaDeBuild}
${ev}
    ind = {}
${ek}${eL.alinear}
    return ind


def entry_long(ind, i):
${H(e.entryLong,eh)}


def entry_short(ind, i):
${H(e.entryShort,eh)}


def exit_rule(ind, i):
${H(e.exit,eh)}
${function(e,t){let{largo:r,corto:o}=n(e);return r||o?`

# Which side's entry order rests at a level of its own instead of the signal
# bar's close.
ENTRY_LEVEL = {"BUY": ${r?"True":"False"}, "SELL": ${o?"True":"False"}}


def entry_level(ind, i, side):
    """Where the entry order rests before its distance, read on the signal bar as
    the rules read it. None is no value yet: the backtest places no order then."""
    if side == "BUY":
        return ${r?M(r,t):"None"}
    return ${o?M(o,t):"None"}
`:""}(e,eh)}${function(e,t){let r=(0,s.modoDelStop)(e.risk);if("PIPS"===r)return"";let o=(0,s.atrDelStop)(e.risk);return`
${o?`
# The ATR that measures the stop, read on the signal bar (stop_unit()).
STOP_ATR = {"now": None}


def read_stop_atr(ind, i):
    """Reads it for this bar; True when it has a value, as the backtest needs one."""
    STOP_ATR["now"] = ${M(o,t)}
    return STOP_ATR["now"] is not None and STOP_ATR["now"] > 0
`:""}

def set_distances(price):
    """The stop and the target of this entry, in pips, as the backtest measures
    them when it decides it: ${"ATR"===r?"STOP_LOSS_FACTOR and TAKE_PROFIT_FACTOR times the ATR of the signal bar":"STOP_LOSS_FACTOR and TAKE_PROFIT_FACTOR percent of the entry price — the close, or the order's price"}.
    No value yet: no entry, as in the backtest."""
    global STOP_LOSS_PIPS, TAKE_PROFIT_PIPS
    unit = ${o?'STOP_ATR["now"]':"price / 100.0"}
    if unit is None or not (unit > 0):
        return False
    STOP_LOSS_PIPS = unit * STOP_LOSS_FACTOR / PIP_SIZE
    TAKE_PROFIT_PIPS = unit * TAKE_PROFIT_FACTOR / PIP_SIZE
    return True


def recall_distances():
    """The distances the last run measured, from its state file: what a trade
    found without its stop after a restart was measured with."""
    global STOP_LOSS_PIPS, TAKE_PROFIT_PIPS
    try:
        with open(STATE_FILE) as f:
            kept = json.load(f).get("distances") or {}
        STOP_LOSS_PIPS = float(kept.get("stop", STOP_LOSS_PIPS))
        TAKE_PROFIT_PIPS = float(kept.get("target", TAKE_PROFIT_PIPS))
    except (OSError, ValueError):
        pass
`}(e,eh)}
${function(e,t){if("PIPS"===(0,s.modoDelStop)(e.risk))return t;let r=(e,t,r)=>{if(!e.includes(t))throw new E.ErrorConPlantilla('The bot\'s engine no longer says "{text}"',{text:t});return e.split(t).join(r)},o=t;return(0,s.atrDelStop)(e.risk)&&(o=r(o,"        elif entry_long(ind, i):","        elif not read_stop_atr(ind, i):\n            pass\n        elif entry_long(ind, i):")),o.includes("    lots = compute_lots(book, close)\n    pos = open_position(side, price, units_for(lots))")&&(o=r(o,"    lots = compute_lots(book, close)\n    pos = open_position(side, price, units_for(lots))","    if not set_distances(close):\n        return []\n    lots = compute_lots(book, close)\n    pos = open_position(side, price, units_for(lots))")),o.includes("    size = units_for(compute_lots(book, price))")&&(o=r(o,"    size = units_for(compute_lots(book, price))","    if not set_distances(price):\n        return None\n    size = units_for(compute_lots(book, price))")),o=r(o,'        print("  it had no stop resting. Putting one at the strategy\'s distance.")',`        recall_distances()
        if not (STOP_LOSS_PIPS > 0):
            print("  it had no stop resting, and the distance it was measured with is not kept: "
                  "the stop goes at the entry, the safe side to be wrong on.")
        print("  it had no stop resting. Putting one at the strategy's distance.")`),o=r(o,'        "day_start_equity": book.day_start_equity,',`        "day_start_equity": book.day_start_equity,
        "distances": {"stop": STOP_LOSS_PIPS, "target": TAKE_PROFIT_PIPS},`)}(e,function(e,t){let{largo:r,corto:o}=n(e);if(!r&&!o)return t;let i=(e,t,r)=>{if(!e.includes(t))throw new E.ErrorConPlantilla('The bot\'s engine no longer says "{text}"',{text:t});return e.split(t).join(r)},a=t;return a=i(a,'enter(book, "BUY", close, stamp, i)','enter(book, "BUY", close, stamp, i, entry_level(ind, i, "BUY"))'),a=i(a,'enter(book, "SELL", close, stamp, i)','enter(book, "SELL", close, stamp, i, entry_level(ind, i, "SELL"))'),a=i(a,"def enter(book, side, close, stamp, i):","def enter(book, side, close, stamp, i, level=None):"),a=i(a,"lambda price, k: enter(book, side, close, stamp, i))","lambda price, k: enter(book, side, close, stamp, i, level))"),a=i(a,"book.pending = place_entry(book, side, close, stamp)","book.pending = place_entry(book, side, close, stamp, level)"),a=i(a,"def place_entry(book, side, close, stamp):","def place_entry(book, side, close, stamp, level=None):"),a=i(a,"    price = close + (offset if above else -offset)\n",`    base = close
    if ENTRY_LEVEL.get(side):
        # The level the strategy names. No value yet, or on the wrong side of the
        # close (a buy stop below it), and the backtest places no order.
        if level is None:
            print("  the entry level has no value yet: no order, as in the backtest.")
            return None
        base = level
    price = base + (offset if above else -offset)
    if ENTRY_LEVEL.get(side) and ((price <= close) if above else (price >= close)):
        print(f"  the level ({price:.6g}) is on the wrong side of the close: no order, as in the backtest.")
        return None
`)}(e,function(e,t,r=!1){let o=t?", refs":"";return`# ── The open trade ───────────────────────────────────────────────────────────
# Two things the exchange does not know and the bot has to remember: how far
# the price has run in the trade's favour — the trailing stop is measured from
# that high-water mark, not from where the price is now — and whether the stop
# has already been moved to break-even. And a third for the clock: which bar
# it opened on.

class Position:
    def __init__(self, side, entry, size):
        self.side = side                       # "BUY" or "SELL"
        self.sign = 1 if side == "BUY" else -1
        self.entry = entry
        self.size = size                       # units of the coin
        self.stop = entry - STOP_LOSS_PIPS * PIP_SIZE * self.sign
        self.target = entry + TAKE_PROFIT_PIPS * PIP_SIZE * self.sign
        self.best = entry
        self.moved_to_break_even = False
        self.moved_on = None                   # open time of the bar at whose close the stop last moved
        self.stop_moved_on = None              # live: ... and of the one whose look put the moved stop at the exchange
        self.stop_oid = None
        self.target_oid = None
        self.stop_at = None                    # live: the price its stop really rests at, or None
        self.target_at = None                  # ... and its target
        self.opened = None                     # open time of the bar it entered on, ms
        self.gone = False                      # live: closed at the exchange while the bot was stopped
        self.closes = None                     # live: (reason, price, bar) once the exchange has closed it
        self.open_now = None                   # live: the newest bar when the exchange last said it was open

    @property
    def lots(self):
        """Its size as the backtest counts it."""
        return self.size / UNITS_PER_LOT
${e?`

class Pending:
    """The entry order left waiting for the price to come to it."""

    def __init__(self, side, price, size, placed):
        self.side = side
        self.sign = 1 if side == "BUY" else -1
        self.price = price                     # the level, before any fill
        self.size = size                       # units of the coin
        self.placed = placed                   # open time of the bar that signalled, ms
        # It may fill from the bar after that one, and on ENTRY_EXPIRY_BARS more.
        self.last = 1 + max(0, ENTRY_EXPIRY_BARS)
        self.stop = price - STOP_LOSS_PIPS * PIP_SIZE * self.sign
        self.target = price + TAKE_PROFIT_PIPS * PIP_SIZE * self.sign
        self.oid = None                        # live: the order resting at the exchange
        self.grouped = False                   # live: its stop and target ride with it
        self.guarded = False                   # live: filled, and protected between bars
        self.at_market = False                 # live: the price was past it; bought at market
        self.withdrawn = False                 # live: cancelled at the end of its last bar`:""}


def trailing_distance(atr_now):
    """How far behind the high-water mark the stop rides, or None for no trail."""
    if TRAILING_MODE == "ATR":
        if TRAILING_ATR_MULT <= 0 or atr_now is None:
            return None                        # no trail until the ATR warms up
        return atr_now * TRAILING_ATR_MULT
    return TRAILING_PIPS * PIP_SIZE if TRAILING_PIPS > 0 else None


def update_stop(pos, high, low, atr_now):
    """Break-even and the trail. Returns the new stop when it moved, else None.

    Both are applied only after the bar's exits have been settled, so neither
    can rescue a bar that already reached the old stop. And break-even sets the
    stop flatly to the entry price, which means a trail that had already carried
    it past entry gets pulled back on the bar break-even first fires. Both are
    the engine's behaviour, kept because the engine is what measured the result
    you are trading.
    """
    extreme = high if pos.side == "BUY" else low
    if (extreme - pos.best) * pos.sign > 0:
        pos.best = extreme
    advance = (pos.best - pos.entry) * pos.sign / PIP_SIZE

    moved = None
    if BREAK_EVEN_PIPS > 0 and not pos.moved_to_break_even and advance >= BREAK_EVEN_PIPS:
        pos.stop = pos.entry
        pos.moved_to_break_even = True
        moved = pos.stop

    distance = trailing_distance(atr_now)
    if distance is not None and distance > 0:
        trailed = pos.best - distance * pos.sign
        if (trailed - pos.stop) * pos.sign > 0:   # a stop only moves in your favour
            pos.stop = trailed
            moved = pos.stop
    return moved


# A level is a price plus some pips, and the sum carries floating-point noise:
# 149.9 + 5 * 0.01 is 149.95000000000002. A bar whose high is exactly 149.95 has
# reached that level — prices sit on a grid, and an order resting there fills —
# but compared bare, it has not. The backtest counts it as reached, with a
# tolerance of a billionth of the price: thousands of times the noise, and
# thousands of times smaller than any market's tick. Same test, same figures.
TOUCH_TOLERANCE = 1e-9


def reaches(high, level):
    """Did the price get up to this level?"""
    return high >= level - abs(level) * TOUCH_TOLERANCE


def falls_to(low, level):
    """Did the price get down to this level?"""
    return low <= level + abs(level) * TOUCH_TOLERANCE


def hit(pos, high, low, levels=None, open_=None, stop_open=None):
    """What this bar did to the trade, as ("STOP_LOSS"|"TAKE_PROFIT", price).

    The stop is tested before the target, so a bar that reached both counts as a
    loss. That is the engine's rule and it is the pessimistic one: the path
    inside a bar is unknown, and assuming the good fill came first is how a
    backtest flatters itself.

    \`open_\`, when given, is the bar's open after the market was CLOSED (a
    weekend): if the bar opens beyond a level, the open is the first price
    there was and the level fills there — the stop as a market order, the
    target at the open or better. The engine does the same since 27-09-2026.
    Only after a closed market: where trading never stops the price crossed
    the level while trading, and a resting order filled at the level.

    \`stop_open\`, when given, is the bar's open after break-even or the trail
    moved the stop at the previous close: the stop went out with this bar's
    first price, so if the bar opens beyond it, it fills at the open. Only the
    stop: the target did not move. The engine does the same since 29-09-2026.

    \`levels\` is (stop, target) when they are not the trade's own: live, the
    prices the two orders really rest at, None for one that is not resting.
    """
    stop, target = levels if levels is not None else (pos.stop, pos.target)
    if stop_open is not None and stop is not None and (stop_open - stop) * pos.sign < 0:
        return ("STOP_LOSS", stop_open)
    if open_ is not None:
        if pos.side == "BUY":
            if stop is not None and open_ < stop:
                return ("STOP_LOSS", open_)
            if target is not None and open_ > target:
                return ("TAKE_PROFIT", open_)
        else:
            if stop is not None and open_ > stop:
                return ("STOP_LOSS", open_)
            if target is not None and open_ < target:
                return ("TAKE_PROFIT", open_)
    if pos.side == "BUY":
        if stop is not None and falls_to(low, stop):
            return ("STOP_LOSS", stop)
        if target is not None and reaches(high, target):
            return ("TAKE_PROFIT", target)
    else:
        if stop is not None and reaches(high, stop):
            return ("STOP_LOSS", stop)
        if target is not None and falls_to(low, target):
            return ("TAKE_PROFIT", target)
    return None


def bars_since(candles, i, stamp):
    """Bars from the one that opened at \`stamp\` to bar i, counted along the
    bars as the backtest counts them: by position, not by the clock."""
    lo, hi = 0, i
    while lo <= hi:
        mid = (lo + hi) // 2
        t = int(candles[mid]["t"])
        if t == stamp:
            return i - mid
        if t < stamp:
            lo = mid + 1
        else:
            hi = mid - 1
    # Older than the bars fetched: Hyperliquid's bars follow one another
    # without gaps, so the clock gives the same count.
    return (int(candles[i]["t"]) - stamp) // BAR_MS


def time_is_up(pos, candles, i):
    """The clock exits, counted as the backtest counts them: bars since the bar
    it opened on; minutes between that bar's opening and this one's; and the
    closing window of the bar that starts next (closing_window())."""
    stamp = int(candles[i]["t"])
    bars = bars_since(candles, i, pos.opened)
    minutes = (stamp - pos.opened) / 60_000
    by_bars = MAX_BARS_IN_TRADE > 0 and bars >= MAX_BARS_IN_TRADE
    by_minutes = MAX_MINUTES_IN_TRADE > 0 and minutes >= MAX_MINUTES_IN_TRADE
    return by_bars or by_minutes or closing_window(next_start(candles, i))


def next_start(candles, i):
    """When the bar after bar i starts: the next one fetched, or the one forming
    now. Hyperliquid's bars follow one another without gaps."""
    return int(candles[i + 1]["t"]) if i + 1 < len(candles) else int(candles[i]["t"]) + BAR_MS


def _whole_hour(h):
    return h is not None and h == int(h) and 0 <= h <= 23


def closing_window(start):
    """The closing window (15-12-2026), BEFORE the gap the closing hour and the
    Friday close are there to avoid: the bar that starts at \`start\`, read on its
    own clock (UTC) and length, with no price it has not had. Any part of it
    between CLOSE_AT_HOUR_UTC and the next hour, or ending after Friday's
    CLOSE_ON_FRIDAY_HOUR_UTC of its week (a weekend bar too), puts it in. In it
    nothing is open, as in the backtest: what is open closes at its first price,
    nothing new opens and a waiting order comes off."""
    if _whole_hour(CLOSE_AT_HOUR_UTC):
        in_day = start % 86_400_000
        frm = int(CLOSE_AT_HOUR_UTC) * 3_600_000
        # That day's hour, or the next day's for a bar that runs past midnight.
        if (in_day < frm + 3_600_000 and frm < in_day + BAR_MS) or frm + 86_400_000 < in_day + BAR_MS:
            return True
    if _whole_hour(CLOSE_ON_FRIDAY_HOUR_UTC):
        # Milliseconds since Monday 00:00 UTC: 1 January 1970 was a Thursday.
        in_week = (start + 3 * 86_400_000) % 604_800_000
        if in_week + BAR_MS > 4 * 86_400_000 + int(CLOSE_ON_FRIDAY_HOUR_UTC) * 3_600_000:
            return True
    return False


def clock_allows(stamp, nxt):
    """The trading hours, on the UTC clock of the signal bar; and the closing
    window of the bar that starts next, \`nxt\`: nothing new opens in it."""
    if closing_window(nxt):
        return False
    if TRADE_FROM_HOUR_UTC is None or TRADE_TO_HOUR_UTC is None or TRADE_FROM_HOUR_UTC == TRADE_TO_HOUR_UTC:
        return True
    hour = time.gmtime(stamp // 1000).tm_hour
    if TRADE_FROM_HOUR_UTC < TRADE_TO_HOUR_UTC:
        return TRADE_FROM_HOUR_UTC <= hour < TRADE_TO_HOUR_UTC
    return hour >= TRADE_FROM_HOUR_UTC or hour < TRADE_TO_HOUR_UTC


def implied_pip(price):
    """The pip the engine derives from a price: the power of ten that leaves it
    at about five significant figures."""
    if not (price > 0):
        return 0.0001
    return float(f"1e{math.floor(math.log10(price)) - 4}")


def check_pip(price):
    """Is PIP_SIZE the one the backtest measured with? Returns True to go on.

    When it came with the history that was measured (PIP_IS_KNOWN), it is: the
    engine took it once, from the price when the history was loaded, and kept
    it. The price may have crossed a power of ten since — BTC measured at
    104,000 has a pip of 10 and now trades near 80,000 — and the pip stays 10,
    because a 30-pip stop was 300 away when it was measured and must still be.
    Deriving it again from today's price would put every level ten times
    closer.

    Otherwise the pip is a guess, and the price is the best evidence there is.
    It is not a convention here. It is the power of ten that leaves the price at
    five significant figures — a dollar for BTC near 78,000, ten cents for ETH
    near 2,400, a cent for SOL near 100 — which is how the engine derives it
    when the history carries none. The wrong one is not a rounding difference:
    every distance in the strategy is counted in pips, so it puts the stop and
    the target ten or a hundred times further out than the ones that were
    tested, on a trade sized for the other number. It is worth refusing over.
    """
    if PIP_IS_KNOWN:
        return True
    ought = implied_pip(price)
    if abs(ought - PIP_SIZE) <= PIP_SIZE * 1e-9:
        return True
    print(f"PIP_SIZE is {PIP_SIZE:g}, but {COIN} at {price:g} prices in {ought:g}.", file=sys.stderr)
    print(f"  The {STOP_LOSS_PIPS}-pip stop would sit {STOP_LOSS_PIPS * PIP_SIZE:g} away "
          f"instead of {STOP_LOSS_PIPS * ought:g} — not the trade that was measured.", file=sys.stderr)
    print(f"  Set PIP_SIZE = {ought:g} at the top of this file if that is the pip "
          f"the backtest ran with. If the price was in another power of ten when the "
          f"history was measured, the backtest's pip is that one's.", file=sys.stderr)
    if LIVE:
        print("  Refusing to trade until it agrees.", file=sys.stderr)
        return False
    print("  Running dry anyway, so you can see what it would have done.", file=sys.stderr)
    return True


def pip_value_per_lot(price):
    """What one pip is worth on one lot, in dollars: the engine's pipValuePerLot."""
    flat = PIP_SIZE * UNITS_PER_LOT
    if ACCOUNT_SIDE == "base" and price > 0:
        return flat / price
    return flat


def pnl_of(pos, exit_price):
    """Money, gross of costs, counted as the engine counts it: pips, times lots,
    times what a pip is worth on a lot.

    Deliberately gross: the bot cannot know the commission and the funding the
    backtest charged, and a guard that silently assumed them would be a guess
    wearing a number's clothes. The daily guards and the sizing read this, and
    one that trips slightly late beats one that trips on invented figures.
    """
    pips = (exit_price - pos.entry) * pos.sign / PIP_SIZE
    return pips * pos.lots * pip_value_per_lot(exit_price)


# ── How much ─────────────────────────────────────────────────────────────────
# The engine's computeLots, line for line and in the same order, so that the
# same account gets the same size down to the last hundredth of a lot.

MIN_LOT = 0.01
KELLY_WARMUP_TRADES = 20
KELLY_MAX_FRACTION = 0.25


def _round_half_up(x):
    """JavaScript's Math.round, which the engine uses: halves go up. Python's
    round() sends them to the even neighbour, and 0.125 lots would come out
    0.12 here and 0.13 in the backtest."""
    r = math.floor(x)
    return r + 1 if x - r >= 0.5 else r


def round_lot(lots):
    return max(MIN_LOT, _round_half_up(lots * 100) / 100)


def notional_per_lot(price):
    return UNITS_PER_LOT if ACCOUNT_SIDE == "base" else UNITS_PER_LOT * price


def leverage():
    """The leverage the backtest capped every size at: the account's, or the
    venue's own ceiling when that is lower."""
    venue = VENUE_MAX_LEVERAGE
    if venue is None:
        specs()
        venue = _venue_leverage if _venue_leverage else math.inf
    return min(LEVERAGE, venue)


def max_affordable_lots(balance, price):
    """The largest position the account could margin, as the engine caps it."""
    lev = leverage()
    if lev == math.inf:
        return math.inf
    if not (lev > 0) or not (price > 0) or not (balance > 0):
        return MIN_LOT
    margin = notional_per_lot(price) / lev
    if not (margin > 0):
        return MIN_LOT
    return max(MIN_LOT, math.floor((balance / margin) * 100) / 100)


def compute_lots(book, price):
    """Lots for the next trade, entering at \`price\`."""
    balance = equity(book.equity)

    def capped(lots):
        return min(lots, max_affordable_lots(balance, price))

    if SIZING == "FIXED_LOT":
        return capped(LOT)
    sl = STOP_LOSS_PIPS
    pip_value = pip_value_per_lot(price)
    if not (sl > 0) or not (pip_value > 0):
        return MIN_LOT

    def risk_percent_lots():
        amount = balance * (RISK_PER_TRADE_PCT / 100)
        return round_lot(amount / (sl * pip_value))

    if SIZING == "RISK_PERCENT":
        return capped(risk_percent_lots())
    total = book.wins + book.losses
    if total < KELLY_WARMUP_TRADES or book.wins == 0 or book.losses == 0:
        return capped(risk_percent_lots())
    win_rate = book.wins / total
    avg_win = book.sum_win / book.wins
    avg_loss = book.sum_loss / book.losses
    payoff = avg_win if avg_loss == 0 else avg_win / avg_loss
    raw = 0 if payoff == 0 else win_rate - (1 - win_rate) / payoff
    fraction = min(max(raw, 0.01), KELLY_MAX_FRACTION)
    amount = balance * fraction
    return capped(round_lot(amount / (sl * pip_value)))


def units_for(lots):
    """Lots as the exchange counts them: units of the coin, at its precision.

    The nearest size the exchange takes, and on a tie the smaller one: a
    rounding never adds risk the backtest did not take. Where the exchange's
    step is coarser than 0.01 lot (a few coins trade in whole units) that is
    not the size that was measured, and it is said. Until 19-09-2026 this was
    Python's round(), which sends ties to the even neighbour: 1.5 lots went
    out as 2 units and 2.5 as 2.
    """
    decimals = specs()[1]
    want = lots * UNITS_PER_LOT
    scaled = want * 10 ** decimals
    whole = math.floor(scaled)
    if scaled - whole > 0.5 + 1e-9:
        whole += 1
    units = float(round(whole / 10 ** decimals, decimals))
    if units > 0 and abs(units - want) > 0.01 * want:
        print(f"  Hyperliquid trades {COIN} in steps of {10 ** -decimals:g}: the {lots:g} lots the "
              f"backtest sized ({want:g} units) go out as {units:g}.", file=sys.stderr)
    return units


class Book:
    """What the bot carries from one bar to the next, as the backtest carries it:
    the trade, the order waiting, the day's guards, and the running figures the
    size is computed from."""

    def __init__(self, balance):
        self.position = None
        self.pending = None
        self.equity = balance                  # the starting balance plus every closed trade
        self.day = None
        self.day_start_equity = balance
        self.day_pnl = 0.0
        self.trades_today = 0
        self.wins = 0                          # closed with a profit — Kelly's tally
        self.losses = 0
        self.sum_win = 0.0
        self.sum_loss = 0.0
        self.at_open = None                    # dry: what the last close sent at the market (at_the_open())
        self.last = None                       # open time of the last bar handled, ms${r?`
        self.peak = balance                    # the account cut-off: the highest closed balance
        self.streak = 0                        # losing trades in a row
        self.week = None                       # the UTC week being counted, from Monday
        self.week_start_equity = balance
        self.week_pnl = 0.0
        self.halted = None                     # when and why the cut-off tripped`:""}


${r?`def note_for_cut_off(book, pnl, stamp):
    """Each closed trade, as the backtest notes it: the streak, the week, the
    peak — and the cut-off, once, if one of them reaches its limit."""
    book.streak = book.streak + 1 if pnl < 0 else 0
    book.week_pnl += pnl
    book.peak = max(book.peak, book.equity)
    if book.halted:
        return
    why = None
    if KILL_MAX_DRAWDOWN_PCT > 0 and book.peak > 0 and \\
            (book.peak - book.equity) / book.peak * 100 >= KILL_MAX_DRAWDOWN_PCT:
        why = f"the balance fell {(book.peak - book.equity) / book.peak * 100:.2f}% from its peak"
    elif KILL_MAX_CONSECUTIVE_LOSSES > 0 and book.streak >= KILL_MAX_CONSECUTIVE_LOSSES:
        why = f"{book.streak} losing trades in a row"
    elif KILL_MAX_WEEKLY_LOSS_PCT > 0 and book.week_start_equity > 0 and \\
            -book.week_pnl / book.week_start_equity * 100 >= KILL_MAX_WEEKLY_LOSS_PCT:
        why = f"this week's loss reached {-book.week_pnl / book.week_start_equity * 100:.2f}%"
    if why:
        book.halted = {"time": stamp, "why": why}
        notify(f"ACCOUNT CUT-OFF on {COIN}: {why}. This bot opens nothing more until you set "
               f"KILL_SWITCH_RESET = True and start it again.")


`:""}def day_allows(book):${r?`
    if book.halted:
        print(f"  the account cut-off tripped ({book.halted['why']}): no new trades.")
        return False`:""}
    if MAX_TRADES_PER_DAY > 0 and book.trades_today >= MAX_TRADES_PER_DAY:
        print(f"  {book.trades_today} trades today; that is the limit.")
        return False
    if MAX_DAILY_LOSS_PCT > 0 and book.day_start_equity > 0 and \\
            (-book.day_pnl / book.day_start_equity) * 100 >= MAX_DAILY_LOSS_PCT:
        print(f"  down {-book.day_pnl:.2f} today; no more trades until tomorrow.")
        return False
    return True


# ── The exchange ─────────────────────────────────────────────────────────────
def info(payload, url=None):
    """A read from a public endpoint: the order network's unless told otherwise.
    No key involved."""
    body = json.dumps(payload).encode()
    req = urllib.request.Request(url or INFO_URL, data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


_specs = None
_venue_leverage = None


def specs():
    """How many decimals Hyperliquid accepts for this coin's price and size.

    A perpetual takes at most five significant figures, and at most 6 minus
    szDecimals places after the point. One digit too many is not rounded by the
    exchange, it is rejected — and a rejected stop is not a stop, which is why
    this is worth a request rather than a guess.

    Asked of the coin's own DEX: a HIP-3 market (xyz:BRENTOIL) is not in the
    main book's list, and without \`dex\` it got the defaults — no decimals at
    all for the size, so half a barrel rounded to nothing. Dry, from the main
    network, whose market it follows; live, from the one it trades on.
    """
    global _specs, _venue_leverage
    if _specs is None:
        _specs = (6, 0)
        try:
            meta = info({"type": "meta", "dex": DEX}, INFO_URL if LIVE else DATA_URL)
            for asset in meta.get("universe", []):
                if asset.get("name") in (COIN, COIN.split(":", 1)[-1]):
                    sz = int(asset.get("szDecimals", 0))
                    _specs = (6 - sz, sz)
                    if asset.get("maxLeverage"):
                        _venue_leverage = float(asset["maxLeverage"])
                    break
        except Exception as e:
            print(f"  warning: could not read the tick rules ({e})", file=sys.stderr)
    return _specs


def tick_step(px):
    """The exchange's price grid near \`px\`: five significant figures, and no
    more than 6 - szDecimals places after the point.

    Except whole numbers, which Hyperliquid always accepts however many
    figures they have. Above 100,000 five figures are tens: a stop the backtest
    put at 114,823 would rest at 114,820, and a bar whose low was 114,821
    would fill it here and not there. So there the grid is the whole number.
    """
    if abs(px) >= 100_000:
        return 1.0
    finest = 10.0 ** -specs()[0]
    if not (abs(px) > 0):
        return finest
    return max(10.0 ** (math.floor(math.log10(abs(px))) - 4), finest)


def tick_to(px, up):
    """The price on the grid at or above \`px\` (\`up\`), or at or below it.

    A level within the touch tolerance of a grid price is on it: 149.9 plus
    five pips of 0.01 is 149.95000000000002, and that is 149.95.
    """
    step = tick_step(px)
    slack = abs(px) * TOUCH_TOLERANCE
    n = math.ceil((px - slack) / step) if up else math.floor((px + slack) / step)
    decimals = max(0, -math.floor(math.log10(step) + 1e-9))
    return float(round(n * step, decimals))


def resting(side, kind, level):
    """The price an order for \`level\` rests at: "sl" or "tp" of a trade on
    \`side\`${e?', or "entry" of the waiting order that opens one':""}.

    On the grid, and on the side where the exchange fills it on exactly the
    bars the backtest does. The backtest stops a long when the low comes down
    to its level; prices move on the grid, so that is when the low reaches the
    grid price at or below the level, and the stop rests there. A short's stop,
    and a long's target, at or above. A level from a price on the grid and a
    whole number of pips is on the grid already; one trailed by the ATR is not
    (149.812), and until 19-09-2026 it rested at the NEAREST grid price, which
    is sometimes on the market's side of the level: a short's stop at 149.81
    was filled by a high of 149.81 that never reached the backtest's 149.812,
    and the trade ended on another bar. It fills now where the backtest's does,
    at a price less than one tick from its level, which is what the exchange
    can take.
    """
    ${e?`if kind == "entry":
        up = (side == "BUY") == (ENTRY_KIND == "STOP")
    elif`:"if"} kind == "sl":
        up = side == "SELL"
    else:
        up = side == "BUY"
    return tick_to(level, up)


_exchange = None


def exchange():
    """The signing client, built once and only when an order is really sent.

    The SDK is imported here rather than at the top of the file so that running
    dry needs nothing installed: the bot can be read, run, and compared against
    the backtest with a bare Python interpreter.
    """
    global _exchange
    if _exchange is None:
        from eth_account import Account
        from hyperliquid.exchange import Exchange
        from hyperliquid.utils import constants
        base = constants.MAINNET_API_URL if MAINNET else constants.TESTNET_API_URL
        extra = {"perp_dexs": ["", DEX]} if DEX else {}
        try:
            _exchange = Exchange(Account.from_key(SECRET), base, account_address=ADDRESS, **extra)
        except TypeError:
            raise SystemExit(f"This hyperliquid-python-sdk cannot trade {COIN}: a HIP-3 market needs "
                             f"one that takes perp_dexs. pip install -U hyperliquid-python-sdk")
    return _exchange


def held():
    """What the exchange says we hold: (signed size, entry price).

    Positive size is long, negative is short, zero is flat. Asked of the coin's
    own DEX: without it, a HIP-3 position reads as none at all.
    """
    if not ADDRESS:
        return (0.0, 0.0)
    state = info({"type": "clearinghouseState", "user": ADDRESS, "dex": DEX})
    for entry in state.get("assetPositions", []):
        p = entry.get("position", {})
        if p.get("coin") == COIN:
            return (float(p.get("szi", 0.0) or 0.0), float(p.get("entryPx", 0.0) or 0.0))
    return (0.0, 0.0)


def existing_triggers():
    """The stop and the target already resting for this coin: (oid, px, oid, px).

    Only reduce-only ones: an entry stop waiting to open a trade is a trigger
    order too, and taking it for the trade's stop would leave the trade bare.

    And the newest of each. Hyperliquid lists open orders newest first, and
    more than one stop can be resting: the one a trail replaced, if its cancel
    failed, or one left behind by an entry that was withdrawn. The newest is
    the one this bot put there last. Until 19-09-2026 the last one listed won,
    which is the oldest: restarted, the bot took a stale stop for its own.
    """
    try:
        orders = info({"type": "frontendOpenOrders", "user": ADDRESS, "dex": DEX})
    except Exception as e:
        print(f"  warning: could not read the resting orders ({e})", file=sys.stderr)
        return (None, None, None, None)
    stop_oid = stop_px = tp_oid = tp_px = None
    for o in orders:
        if o.get("coin") != COIN or not o.get("isTrigger") or not o.get("reduceOnly"):
            continue
        kind = str(o.get("orderType", "")).lower()
        if "stop" in kind and stop_oid is None:
            stop_oid, stop_px = o.get("oid"), float(o.get("triggerPx"))
        elif ("take" in kind or "profit" in kind) and tp_oid is None:
            tp_oid, tp_px = o.get("oid"), float(o.get("triggerPx"))
    return (stop_oid, stop_px, tp_oid, tp_px)


def clear_leftovers():
    """Takes off every reduce-only order still resting for this coin. Called
    only when flat, where none of them can belong to a trade."""
    try:
        orders = info({"type": "frontendOpenOrders", "user": ADDRESS, "dex": DEX})
    except Exception as e:
        print(f"  warning: could not read the resting orders ({e})", file=sys.stderr)
        return
    for o in orders:
        if o.get("coin") == COIN and o.get("reduceOnly"):
            _cancel(o.get("oid"), "a stop or target left resting")


def adopt():
    """Picks up a position that was already open when this run started.

    Without it, a restart begins flat and the next signal opens a second trade
    on top of the first. On a netting venue that is not two trades: it is one of
    twice the size, with a stop that was sized for half of it.
    """
    if not LIVE:
        return None
    try:
        size, entry = held()
    except Exception as e:
        print(f"could not read the open position ({e}); refusing to start blind.", file=sys.stderr)
        raise
    if abs(size) < 1e-12:
        return None

    side = "BUY" if size > 0 else "SELL"
    pos = Position(side, entry, abs(size))
    print(f"A {side} of {abs(size)} {COIN} at {entry:.6g} was already open.")

    stop_oid, stop_px, tp_oid, tp_px = existing_triggers()
    if stop_px is not None:
        # The resting stop is kept, not replaced. It may have been trailed a long
        # way up, and putting it back at the entry's distance would be loosening
        # it — moving a stop against the trade is the one thing this never does.
        pos.stop, pos.stop_oid, pos.stop_at = stop_px, stop_oid, stop_px
    if tp_px is not None:
        pos.target, pos.target_oid, pos.target_at = tp_px, tp_oid, tp_px

    # The high-water mark is gone with the process that held it, so the trail
    # starts again from the entry. That can only ever tighten the stop from here,
    # never loosen it, which is the safe direction to be wrong in. And if the
    # stop already sits at or beyond the entry, break-even has plainly happened
    # already — saying otherwise would let it fire again and yank the stop back.
    pos.moved_to_break_even = (pos.stop - pos.entry) * pos.sign >= 0

    if pos.stop_oid is None:
        print("  it had no stop resting. Putting one at the strategy's distance.")
        pos.stop = pos.entry - STOP_LOSS_PIPS * PIP_SIZE * pos.sign
    keep_protected(pos)
    print(f"  carrying on with it: stop {pos.stop:.6g}, target {pos.target:.6g}")
    return pos


_last_equity = None


def equity(fallback):
    """The account, for the size and the daily guard. Live, what Hyperliquid
    says it is worth — the last good reading if this one fails; dry, the
    backtest's own running figure, which is \`fallback\`.

    Closed equity, as the backtest counts it: Hyperliquid's accountValue less
    what the open positions have not realised yet. With a trade open when a new
    day starts, accountValue carries that trade's running profit or loss, and
    the day's loss limit would be measured against a figure the backtest never
    had (19-09-2026).
    """
    global _last_equity
    if not (LIVE and ADDRESS):
        return fallback
    try:
        state = info({"type": "clearinghouseState", "user": ADDRESS, "dex": DEX})
        floating = sum(float(p.get("position", {}).get("unrealizedPnl", 0.0) or 0.0)
                       for p in state.get("assetPositions", []))
        _last_equity = float(state["marginSummary"]["accountValue"]) - floating
    except Exception as e:
        print(f"  warning: could not read the account value ({e})", file=sys.stderr)
    if _last_equity is None:
        print("  warning: sizing on STARTING_BALANCE: the account has not been read yet", file=sys.stderr)
        return fallback
    return _last_equity


def _oid(result):
    """The order id buried in the response, or None if the order did not rest."""
    try:
        return result["response"]["data"]["statuses"][0]["resting"]["oid"]
    except (KeyError, IndexError, TypeError):
        return None


def _rest(pos, price, kind):
    """Parks one reduce-only trigger order: kind is "sl" or "tp". Returns its
    order id, or None if it did not rest.

    Reduce-only is the load-bearing word. An order that can only shrink the
    position cannot, however it fills, open a new one.

    It never raises. The SDK does, on a 4xx, a 5xx or a timeout, and until
    19-09-2026 that went straight out of open_position(): the entry had filled,
    the bot never learnt it, the position sat at the exchange with no stop,
    and the next signal bought again on top of it.
    """
    px = resting(pos.side, kind, price)
    what = "stop" if kind == "sl" else "target"
    order_type = {"trigger": {"triggerPx": px, "isMarket": True, "tpsl": kind}}
    try:
        result = exchange().order(COIN, pos.side == "SELL", abs(pos.size), px, order_type, reduce_only=True)
    except Exception as e:
        notify(f"{COIN}: the {what} at {px:.6g} was not placed ({e}). It is sent again until it rests.", key=what)
        return None
    oid = _oid(result)
    if oid is None:
        notify(f"{COIN}: the {what} at {px:.6g} did not rest ({result}). It is sent again until it rests.", key=what)
    return oid


def protected(pos):
    """Are the stop and the target resting where the trade has them now?"""
    return (pos.stop_oid is not None and pos.target_oid is not None
            and pos.stop_at == resting(pos.side, "sl", pos.stop)
            and pos.target_at == resting(pos.side, "tp", pos.target))


# The open time of the last bar looked at: a stop placed from then until the next
# look goes out after that bar's close (keep_protected, settle).
_look = None


def keep_protected(pos):
    """Makes the exchange hold what the trade needs: its stop where pos.stop
    says, its target where pos.target says. True when both rest there.

    Whatever is missing or elsewhere goes on now, and what it replaces comes
    off only once the new one rests. The other way round leaves a window with
    no stop at all, and that window is exactly where a gap goes through. Two
    reduce-only stops resting at once cost nothing — whichever fills first
    closes the trade, and the other cannot reopen it.

    A request that fails leaves what was there, and the bot remembers where
    that is (stop_at, target_at): if the exchange fills it, the trade is booked
    at that price, not at the one it failed to move to. Until 19-09-2026 a
    failed move to break-even left the old stop at the exchange while the bot
    booked the new one: the exchange closed at 149.8, and the bot wrote 150.0
    and a P&L of 0 into Kelly's tally and the day's guard. The loop tries again
    every few seconds while anything is missing (tend()).
    """
    if not LIVE:
        return True
    for kind in ("sl", "tp"):
        level = pos.stop if kind == "sl" else pos.target
        want = resting(pos.side, kind, level)
        oid, at = (pos.stop_oid, pos.stop_at) if kind == "sl" else (pos.target_oid, pos.target_at)
        if oid is not None and at == want:
            continue
        new = _rest(pos, level, kind)
        if new is None:
            continue
        # An order just placed may have closed the trade already —a stop moved
        # past the price fills at once—, so the exchange is asked again.
        pos.open_now = None
        if kind == "sl":
            pos.stop_oid, pos.stop_at = new, want
            # One that replaces the stop resting, put there after this bar's close:
            # the next bar can open beyond it, and then it fills at that open (settle()).
            if oid is not None:
                pos.stop_moved_on = _look
        else:
            pos.target_oid, pos.target_at = new, want
        if oid is not None:
            _cancel(oid, "the old stop" if kind == "sl" else "the old target")
    if pos.stop_oid is None:
        print("  WARNING: no stop is resting for this trade. Trying again every few seconds.",
              file=sys.stderr)
    return protected(pos)


def protect(pos):
    """Puts the stop and the target on the book, next to the position.

    This is what makes the bot's absence survivable. The levels sit at the
    exchange, so they fill on the tick that reaches them — the way the backtest
    filled them inside the bar, not at the next close — and they still fill if
    this process dies, the laptop sleeps, or the network drops for an hour. A
    stop that exists only inside a running program is not a stop.
    """
    keep_protected(pos)


def move_stop(pos):
    """Replaces the resting stop after break-even or the trail moved it: the
    new one on before the old one off (keep_protected). A trail that moved it
    by less than a tick leaves it where it rests."""
    keep_protected(pos)


def _cancel(oid, what):
    try:
        exchange().cancel(COIN, oid)
    except Exception as e:
        print(f"  warning: {what} ({oid}) not cancelled ({e})", file=sys.stderr)


def unprotect(pos):
    """Takes the resting orders off, before closing the trade by hand."""
    if not LIVE:
        return
    for oid in (pos.stop_oid, pos.target_oid):
        if oid is not None:
            _cancel(oid, "order")
    pos.stop_oid = pos.target_oid = None


# ── Opening, settling and closing ────────────────────────────────────────────
def _filled(result):
    """Average price and size actually filled, or (None, None) if it did not."""
    try:
        f = result["response"]["data"]["statuses"][0]["filled"]
        return float(f["avgPx"]), float(f["totalSz"])
    except (KeyError, IndexError, TypeError, ValueError):
        return (None, None)


def announce(pos):
    print(f"  {pos.side} {pos.size} {COIN} @ {pos.entry:.6g}  \xb7  "
          f"stop {pos.stop:.6g}  \xb7  target {pos.target:.6g}")


def open_position(side, price, size=None):
    """Enters at the market, and parks the protection. Returns the Position, or
    None. \`size\` is in units of the coin; without it, LOT's."""
    if size is None:
        size = units_for(LOT)
    if size <= 0:
        print(f"  the size rounds to zero at this coin's precision; nothing sent.", file=sys.stderr)
        return None

    if not LIVE:
        pos = Position(side, price, size)
        announce(pos)
        print("  (dry run: nothing was sent. BFX_LIVE=1 to trade for real)")
        return pos

    if not ADDRESS or not SECRET:
        print("  MISSING key: export HL_ACCOUNT_ADDRESS and HL_SECRET_KEY.", file=sys.stderr)
        return None

    try:
        result = exchange().market_open(COIN, side == "BUY", size)
    except Exception as e:
        # The request may have gone through with its answer lost on the way
        # back. Only the exchange knows, and it is asked below.
        result = e
    avg, got = _filled(result)
    if avg is None:
        try:
            now_held, now_entry = held()
        except Exception as e:
            now_held, now_entry = 0.0, 0.0
            print(f"  warning: could not read the position ({e})", file=sys.stderr)
        if abs(now_held) > 1e-12 and (now_held > 0) == (side == "BUY"):
            avg, got = now_entry, abs(now_held)
            print(f"  the entry request failed ({result}), but it filled.", file=sys.stderr)
    if avg is None:
        # No fill, so no position — and nothing to protect. Returning a Position
        # here would leave the bot believing in a trade that does not exist, and
        # it would sit out every later signal guarding the belief.
        notify(f"{COIN}: the entry did not fill: {result}", key="entry")
        return None

    # The stop and the target are measured from where it actually filled, not
    # from the close that triggered it. The backtest measured a distance; a
    # market order that slipped still owes you that distance, counted from the
    # price you really got.
    pos = Position(side, avg, got or size)
    announce(pos)
    if abs(avg - price) > 1e-12:
        print(f"  (signalled at {price:.6g}, filled at {avg:.6g})")
    protect(pos)
    return pos


def settle(pos, candles, i, newest):
    """Whether the trade is over: ((reason, price), the bar it closed on), or
    None while it is open.

    Dry, bar i is the whole answer. Live, the exchange is the authority: if
    the position is gone then one of the two resting orders filled, and which
    one, and on which bar, is decided by where the bars went — the same test
    the backtest ran, asked of bar i and then of each later one that has
    closed, at the prices the two orders rest at. Normally bar i is the newest
    and the only one. After the bot was not looking — asleep, offline,
    stopped — the exchange may have closed the trade on any bar since, and
    until 19-09-2026 only the bar it woke on was asked: a target filled three
    bars earlier was booked as closed by someone else, at that bar's close. Those are on the exchange's grid (resting()), and a target of 1.20513
    rests at 1.2052: asking about 1.20513 would book the fill at a price the
    exchange never gave. And they are where the orders really are: if moving
    the stop failed, the old one is what filled.

    And whatever is left of the pair comes off. Hyperliquid usually does it
    itself once the position is flat (in public order histories, 627 of 628
    such orders went in the same millisecond as the fill that closed it), but
    one that stays rests at this trade's level, and it would close the next
    trade on the same side the moment the price came back to it. Both are
    cancelled, not just the one the bar points at: a bar that reached both
    cannot say which one the exchange filled, and cancelling an order that is
    gone costs nothing.
    """
    bar = candles[i]
    if not LIVE:
        # The open counts only after a closed market: see hit().
        closed = i > 0 and int(bar["t"]) - int(candles[i - 1]["t"]) > 1.5 * BAR_MS
        # The bar a LIMIT fills on went against the trade to fill it, and its
        # other extreme may have come first: the target counts there only if
        # the bar closes beyond it, and never at that bar's open, which was
        # before the fill. The stop lies beyond the fill, so it stays. As the
        # backtest does since 29-09-2026.
        filling = ${e?'ENTRY_KIND != "STOP" and pos.opened == int(bar["t"])':"False"}
        # And the stop moved at the previous bar's close, which a bar can open beyond: see hit().
        moved = i > 0 and pos.moved_on == int(candles[i - 1]["t"])
        verdict = hit(pos, float(bar["h"]), float(bar["l"]), None, float(bar["o"]) if closed and not filling else None,
                      float(bar["o"]) if moved else None)
        if verdict and verdict[0] == "TAKE_PROFIT" and filling and pos.target is not None:
            c = float(bar["c"])
            if not (reaches(c, pos.target) if pos.side == "BUY" else falls_to(c, pos.target)):
                verdict = None
        return (verdict, i) if verdict else None
    # Asked once per look, not once per bar: open now means open through every
    # bar since, and going through many bars after a gap must not become as
    # many requests.
    now_newest = int(candles[newest]["t"])
    if pos.open_now == now_newest:
        return None
    try:
        if abs(held()[0]) > 1e-12:
            pos.open_now = now_newest
            return None
    except Exception as e:
        print(f"  warning: could not read the position ({e}); leaving it open", file=sys.stderr)
        return None
    levels = (pos.stop_at, pos.target_at)
    unprotect(pos)
    for k in range(i, newest + 1):
        # A moved stop the exchange got at the previous bar's look, on a bar that
        # opens beyond it: triggered at that first price, and filled there (hit()).
        # The one really resting: after a sleep the bot carried the stop along,
        # and the exchange still had the old one, which the price crossed trading.
        moved = k > 0 and pos.stop_moved_on == int(candles[k - 1]["t"])
        verdict = hit(pos, float(candles[k]["h"]), float(candles[k]["l"]), levels, None,
                      float(candles[k]["o"]) if moved else None)
        if verdict:
            return verdict, k
    # Flat, and no bar reached either level: something outside this bot closed
    # the trade — a manual close, a liquidation, a stop moved by hand. Reported
    # rather than guessed at, and the price is only the bar's close.
    return ("CLOSED_ELSEWHERE", float(bar["c"])), i


def market_price():
    """The mid price on the exchange now, or None if it cannot be read: where an
    order sent now is going (an entry order, a stop moved past the price)."""
    try:
        mids = info({"type": "allMids", "dex": DEX})
        return float(mids[COIN])
    except Exception as e:
        print(f"  warning: could not read the price ({e})", file=sys.stderr)
        return None


def close_position(pos, reason, price):
    """Closes at market and takes the resting orders off with it. Returns the
    price it closed at — dry, \`price\`; live, the exchange's — or None if the
    close did not go through: the trade is still open, and protected again.

    Until 19-09-2026 a close that failed was booked anyway, with its stop and
    target already cancelled: the exchange kept a position nobody knew of and
    nothing protected, and the next signal opened another on top of it.

    Until 14-12-2026 a close that went through was booked at the close that
    decided it. A market order sent at a close fills at the next price the
    exchange has, which across a gap is not that close: the balance, the day's
    guard and Kelly's tally now get the price it really filled at.
    """
    print(f"  CLOSE {pos.side} {COIN} @ {price:.6g}  \xb7  {reason}  \xb7  {pnl_of(pos, price):+.2f}")
    if not LIVE:
        return price
    unprotect(pos)
    try:
        result = exchange().market_close(COIN)
        print(f"  close: {result}")
    except Exception as e:
        print(f"  WARNING: the close failed ({e}). The trade stays open, with its stop and target "
              f"put back; it is tried again at the next bar.", file=sys.stderr)
        keep_protected(pos)
        return None
    avg, _ = _filled(result)
    return price if avg is None else avg
${e?Y:""}

# ── One bar ──────────────────────────────────────────────────────────────────
def on_bar(book, candles, ind, i, new_entries=True, final=False, newest=None):
    """One closed bar, handled in the backtest's order. Returns what happened.
${e?`
    1. the order left waiting, if the bar reached it — and a trade opened that
       way is exposed to its stop and target on that same bar, because the
       backtest assumes the worst of a bar whose path it cannot see;`:""}
    2. the stop and the target, anywhere inside the bar;
    3. the exit rule, read at the close: the close goes to the exchange then,
       and fills at its next price — dry, at the next bar's first price;
    4. the clock — bars, minutes, the hour — at the close, and last, so it never
       rescues a trade the bar had already stopped out;
    5. break-even and the trail, on what is still open — and a stop they move
       beyond this close, which no exchange takes, closes the trade here;
    6. and only then, flat${e?" and with no order waiting":""}, a new entry${e?"":`: live the
       order goes now and fills at the exchange's next price, dry at the next
       bar's first price`}.

    Dry, what a close sent at the market is done at the next bar's first price,
    first thing on that bar (at_the_open()): it is the price such an order
    fills at, and the backtest's since 14-12-2026.

    \`new_entries\` is False when something the rules read cannot be trusted on
    this bar, or when the bar went by while the bot was not looking. \`final\`
    is the last bar of a backtest, where it opens nothing because nothing
    after it could manage it: only the comparison against the backtest sets
    it. \`newest\` is the index of the last bar that has closed, when bars after
    i have closed too (on_new_bars).
    """
    global _look
    newest = i if newest is None else newest
    bar = candles[i]
    stamp = int(bar["t"])
    _look = stamp
    # Set first: if handling this bar fails half way, the loop goes on from
    # the next one instead of doing again what was already done.
    book.last = stamp
    high, low, close = float(bar["h"]), float(bar["l"]), float(bar["c"])
    events = []

    # Dry: what the last bar's close sent at the market, done at this bar's
    # first price — in the day of the bar that sent it, so before this one's.
    if book.at_open is not None:
        events += at_the_open(book, bar, i, stamp)

    today = time.strftime("%Y-%m-%d", time.gmtime(stamp / 1000))
    began = today != book.day
    if began:
        book.day, book.trades_today, book.day_pnl = today, 0, 0.0
        book.day_start_equity = equity(book.equity)${r?`
    # The UTC week, from Monday 00:00: 1 January 1970 was a Thursday.
    week = (int(stamp // 86_400_000) + 3) // 7
    week_began = week != book.week
    if week_began:
        book.week, book.week_pnl = week, 0.0
        book.week_start_equity = equity(book.equity)`:""}

    # 0. Live and flat${e?", with nothing waiting":""}, on the bar that may open a trade:
    #    does the exchange agree? A request whose answer was lost may have
    #    opened or kept a position this bot has no record of. Another entry
    #    would not be a second trade but a bigger one, with a stop for half of
    #    it; it is taken over instead, as a restart takes over what it finds.
    if LIVE and i == newest and book.position is None${e?" and book.pending is None":""}:
        try:
            stray = adopt()
        except Exception:
            stray = None
        if stray is not None:
            print("  this bot had no record of it: managing it from here.", file=sys.stderr)
            stray.opened = stamp
            book.position = stray
${e?`
    # 1. The order left waiting.
    if book.pending is not None and book.position is None:
        p = book.pending
        age = bars_since(candles, i, p.placed)
        if age > p.last:
            # It expired untouched. Normally it came off at the end of its last
            # bar (7, below); after a restart past its time nobody took it off.
            late = None if p.withdrawn else withdraw(p)
            book.pending = None
            if late is not None:
                print("  it filled while nothing was watching it: managing it from here, "
                      "with the stop and target resting at the exchange.", file=sys.stderr)
                guard(late)
                late.opened = stamp
                book.position = late
                book.trades_today += 1
                events.append({"event": "open", "bar": i, "side": late.side, "price": late.entry, "lots": late.lots})
        elif age >= 1 and not final:
            gap = i > 0 and int(bar["t"]) - int(candles[i - 1]["t"]) > 1.5 * BAR_MS
            state, pos = fill_of(p, high, low, later=i < newest, opened=float(bar["o"]), first=age == 1, gap=gap)
            if state == "FILLED":
                pos.opened = stamp
                book.position = pos
                book.pending = None
                book.trades_today += 1
                print(f"  {ENTRY_KIND} filled: {pos.side} {pos.size} {COIN} @ {pos.entry:.6g}")
                events.append({"event": "open", "bar": i, "side": pos.side, "price": pos.entry, "lots": pos.lots})
            elif state == "GONE":
                book.pending = None
`:""}
    # 2-4. The exits, in the backtest's order.
    pos = book.position
    if pos is not None:
        if pos.opened is None:
            pos.opened = stamp                 # adopted with no record: the clock starts here
        if pos.closes is None:
            found = settle(pos, candles, i, newest)
            if found is not None:
                (reason, price), k = found
                pos.closes = (reason, price, int(candles[k]["t"]))
        if pos.closes is not None and pos.closes[2] > stamp:
            # The exchange closed it on a later bar, which comes next: it is
            # booked there, in that bar's day, and nothing is done to it here.
            reason = None
        elif pos.closes is not None:
            reason, price, _ = pos.closes
            print(f"  {reason} @ {price:.6g}  \xb7  {pnl_of(pos, price):+.2f}")
            if reason == "CLOSED_ELSEWHERE":
                print("  this bot did not close that one.", file=sys.stderr)
            # Live, the account this bar's day${r?" (or week)":""} started with was read
            # above, after the exchange had closed this trade inside this very
            # bar: it already carried its P&L. The backtest starts the day before
            # the bar and books the trade in it. Until 14-12-2026 the bot measured
            # the day's loss against a figure that had it twice, and stopped early.
            if LIVE and began:
                book.day_start_equity -= pnl_of(pos, price)${r?`
            if LIVE and week_began:
                book.week_start_equity -= pnl_of(pos, price)`:""}
        elif exit_rule(ind, i):
            # Live the close goes now, and is booked at the price the exchange
            # fills it at: its next one. Dry that price is the next bar's first,
            # not known yet: the trade is over, and it is booked there
            # (at_the_open()) — unless there is no next bar. The backtest closes
            # it there too since 14-12-2026; until then, at this close.
            reason = None
            if not LIVE:
                if not final:
                    book.at_open = {"close": "EXIT_RULE"}
            else:
                price = close_position(pos, "EXIT_RULE", close)
                if price is not None:
                    reason = "EXIT_RULE"
        elif time_is_up(pos, candles, i):
            # As the exit rule's (above): live now, at the exchange's next
            # price; dry at the next bar's first. The backtest closes it there
            # too since 14-12-2026; until then, at this close.
            reason = None
            if not LIVE:
                if not final:
                    book.at_open = {"close": "TIME_EXIT"}
            else:
                price = close_position(pos, "TIME_EXIT", close)
                if price is not None:
                    reason = "TIME_EXIT"
        else:
            reason = None
            # 5. Break-even and the trail, at this close, on what the bar did not
            #    close. A stop moved beyond the price has been gone through: no
            #    exchange takes it, and the trade closes at the market, before a
            #    new entry is looked at. Until 29-09-2026 the backtest filled it on
            #    the next bar at the stop's own price, one the market did not offer
            #    after the stop was moved; until 14-12-2026 it closed it at this
            #    close. Now it does what this bot does: the stop goes out with the
            #    next price, and only if that price is past it does the trade close,
            #    there.
            if update_stop(pos, high, low, at(ind.get("_trail_atr"), i)) is not None:
                pos.moved_on = stamp
                print(f"  stop moved to {pos.stop:.6g}")
                if not LIVE:
                    # Dry, that next price is the next bar's first: at_the_open()
                    # closes it there if it is past the stop, and otherwise leaves
                    # the stop in place, as the exchange would.
                    if not final:
                        book.at_open = {"close": "STOP_LOSS", "past": pos.stop}
                # Live, on the bar that has just closed, with the price the
                # exchange has now, a few seconds after that close: the next
                # bar's first, which is what the backtest reads (this close if it
                # cannot be read). Going through bars that went by while the bot
                # was not looking, the market has moved on: the stop goes to the
                # exchange at the end (5, below), which fills it at once if it is
                # past the price, and settle() books that. On the last bar of a
                # comparison (final) there is no next price, as in the backtest.
                elif i == newest and not final:
                    now = market_price()
                    if ((close if now is None else now) - pos.stop) * pos.sign <= 0:
                        reason, price = "STOP_LOSS", close_position(pos, "STOP_LOSS", close)
                        if price is None:
                            reason = None
        if reason is not None:
            events += booked(book, pos, reason, price, i, stamp)

    # 5. The stop and target where they belong, if break-even or the trail moved
    #    the stop (above) or a request failed since (keep_protected): on the
    #    newest bar only. Going through bars that went by, the stop is carried
    #    along as the backtest carried it, and only where it ends up goes to the
    #    exchange; the market is past the others.
    if book.position is not None and book.position.closes is None and i == newest and not protected(book.position):
        move_stop(book.position)

    # 6. And only then, flat${e?" and with nothing waiting":""}, a new trade. Dry, a trade the exit
    #    rule or the clock has just closed is still to be booked, at the next
    #    bar's first price: it is over all the same, and the day's guards are
    #    read once its P&L is in (at_the_open()), as the backtest reads them.
    #    One whose stop has just moved is over only if that price is past the
    #    stop: if it is not, at_the_open() opens nothing.
    closing = book.at_open is not None
    if (book.position is None or closing)${e?" and book.pending is None":""} and not final:
        if not new_entries:
            pass
        elif not closing and not day_allows(book):
            pass
        elif not clock_allows(stamp, next_start(candles, i)):
            pass
        elif entry_long(ind, i):
            events += enter(book, "BUY", close, stamp, i)
        elif entry_short(ind, i):
            events += enter(book, "SELL", close, stamp, i)
        else:
            print(f"  {time.strftime('%H:%M')} no signal")
${e?`
    # 7. An order still waiting on its last bar comes off now: the backtest
    #    lets it fill on this bar, never on the next. So does it if the next bar
    #    is in the closing window (closing_window()): nothing opens in it.
    if book.pending is not None and book.position is None and not book.pending.withdrawn and \\
            (bars_since(candles, i, book.pending.placed) >= book.pending.last
             or closing_window(next_start(candles, i))):
        late = withdraw(book.pending)
        book.pending.withdrawn = True
        if late is not None:
            print("  it filled a moment after its last bar, which the backtest never "
                  "allows: closing it again at the market.", file=sys.stderr)
            close_position(late, "LATE_FILL", close)
            book.pending = None
`:""}
    # (A stop that has just moved may still hold at the next price: the trade is open until then.)
    if book.position is not None and book.position.closes is None and not (closing and book.at_open.get("past") is None):
        p = book.position
        print(f"  {time.strftime('%H:%M')} {p.side} open, stop {p.stop:.6g}, target {p.target:.6g}")
    return events


def booked(book, pos, reason, price, i, stamp):
    """A closed trade, into what the bot carries: the balance, the day,${r?" the cut-off":""}
    and Kelly's tally. Returns its event."""
    pnl = pnl_of(pos, price)
    book.equity += pnl
    book.day_pnl += pnl${r?`
    note_for_cut_off(book, pnl, stamp)`:""}
    # Strictly above or below zero, as the engine counts them: a trade that
    # broke even is neither, for Kelly as for the win rate.
    if pnl > 0:
        book.wins += 1
        book.sum_win += pnl
    elif pnl < 0:
        book.losses += 1
        book.sum_loss += abs(pnl)
    book.position = None
    return [{"event": "close", "bar": i, "reason": reason, "price": price, "pnl": pnl}]


def later(book, go):
    """Dry: an entry this close sent, made at the next bar's first price by
    at_the_open(), with \`go(price, bar)\`."""
    book.at_open = dict(book.at_open or {}, entry=go)


def at_the_open(book, bar, i, stamp):
    """Dry: what the last bar's close sent at the market, done now, at this
    bar's first price — where an order sent at that close fills. Live there is
    nothing to do here: the orders went at that close, and the exchange filled
    them at its next price.

    The close first —the exit rule's or the clock's, or a stop the last close
    moved, if this price is past it— and then the entry, which reads the day's
    guards with that close in. Both belong to the bar that sent them, as the
    backtest books them, so this goes before this bar's day starts."""
    todo, book.at_open = book.at_open, None
    events = []
    price = float(bar["o"])
    if todo.get("close") and book.position is not None:
        pos = book.position
        past = todo.get("past")
        if past is not None and (price - past) * pos.sign > 0:
            # The stop goes to the exchange at this price, and the trade goes
            # on: the entry that close sent finds it open, and opens nothing.
            return events
        close_position(pos, todo["close"], price)
        events += booked(book, pos, todo["close"], price, i, stamp)
        if todo.get("entry") and not day_allows(book):
            return events
    if todo.get("entry"):
        events += todo["entry"](price, i)
    return events


def on_new_bars(book, candles, ind, since, new_entries=True, final=False):
    """Every bar that has closed since the one that opened at \`since\`, in
    order. Returns what happened. It is what main() calls.

    Normally that is one bar: the one that just closed. More when the bot was
    not looking — the computer slept, the network was down, the program was
    stopped. Until 19-09-2026 it handled only the newest of them, and the rest
    were never handled at all. Now each is handled as it would have been at
    its close: the stop and the target, the exit rule, the clock, break-even
    and the trail. What it cannot do is go back in time. A trade the exchange
    closed in the meantime is booked on the bar and at the price it closed
    (settle()). And a signal from a bar that went by is not traded now, at
    another price and maybe after the trade it would have been was already
    over: only the newest bar may open one.

    \`since\` None is a first start: only the newest bar is handled.
    """
    newest = len(candles) - 1
    first = newest
    if since is not None:
        first = next((k for k in range(newest, -1, -1) if int(candles[k]["t"]) <= since), -1) + 1
    events = []
    for k in range(first, newest + 1):
        last = k == newest
        events += on_bar(book, candles, ind, k, new_entries=new_entries and last,
                         final=final and last, newest=newest)
    return events


def enter(book, side, close, stamp, i):
    """The entry the strategy makes, sized as the backtest sized it.${e?` Dry, with
    the exit rule's close still to be booked at the next bar's first price, the
    order is left once it is (at_the_open()): the backtest sizes it with that
    close in the account."""
    if book.at_open is not None:
        later(book, lambda price, k: enter(book, side, close, stamp, i))
        return []
    book.pending = place_entry(book, side, close, stamp)
    return []`:` Live the
    order goes now, and fills at the exchange's next price; dry it fills at the
    next bar's first price, which is that price, once there is one
    (at_the_open())."""
    if not LIVE:
        later(book, lambda price, k: fill(book, side, close, price, stamp, k))
        return []
    return fill(book, side, close, close, stamp, i)


def fill(book, side, close, price, stamp, i):
    """Opens the trade at the market, at \`price\` dry and where the exchange
    fills it live. Sized with the signal's close and the account as it is now,
    as the backtest sizes it; its clock counts from the signal's bar, \`stamp\`."""
    lots = compute_lots(book, close)
    pos = open_position(side, price, units_for(lots))
    # Counted once it is open, as the backtest counts it: an entry that went
    # nowhere — a size that rounds to nothing, an order refused — is no trade,
    # and must not use up MAX_TRADES_PER_DAY (19-09-2026).
    if pos is None:
        return []
    book.trades_today += 1
    pos.opened = stamp
    book.position = pos
    return [{"event": "open", "bar": i, "side": side, "price": pos.entry, "lots": pos.lots}]`}


# ── What a restart needs ─────────────────────────────────────────────────────
# Live only. The exchange keeps the position and its orders. It does not keep
# the running tally the size is computed from, the day's count and loss, when
# the trade opened, how far it ran, where its stop and target were, and the
# last bar the bot saw — which is how a trade that closed while it was stopped
# gets settled.${e?" Nor which order is the entry left waiting.":""}
# Dry runs start fresh.

def save_state(book):
    if not LIVE:
        return
    pos = book.position
    state = {
        "coin": COIN, "equity": book.equity, "wins": book.wins, "losses": book.losses,
        "sum_win": book.sum_win, "sum_loss": book.sum_loss, "last": book.last,
        "day": book.day, "trades_today": book.trades_today, "day_pnl": book.day_pnl,
        "day_start_equity": book.day_start_equity,${r?`
        "cut_off": {"peak": book.peak, "streak": book.streak, "week": book.week,
                    "week_start_equity": book.week_start_equity, "week_pnl": book.week_pnl,
                    "halted": book.halted},`:""}
        "position": None if pos is None else {
            k: getattr(pos, k)
            for k in ("side", "entry", "size", "stop", "target", "stop_oid", "target_oid",
                      "stop_at", "target_at", "opened", "best", "moved_to_break_even",
                      "moved_on", "stop_moved_on")
        },${e?`
        "pending": None if book.pending is None else {
            k: getattr(book.pending, k)
            for k in ("side", "price", "size", "placed", "oid", "grouped", "guarded", "at_market", "withdrawn")
        },`:""}
    }
    try:
        with open(STATE_FILE + ".tmp", "w") as f:
            json.dump(state, f)
        os.replace(STATE_FILE + ".tmp", STATE_FILE)
    except OSError as e:
        print(f"  warning: could not save {STATE_FILE} ({e})", file=sys.stderr)


def resume(book, pos):
    """Puts back what the last run knew, next to what the exchange says.
${e?`
    While it was stopped, the trade it had may have closed at the exchange, or
    the order it had waiting may have filled — or both. main() goes on from
    the last bar the last run handled (book.last), through every bar that
    closed since, as the running bot would have at each close: a fill is taken
    like any fill (fill_of()), on the first of those bars that reached the
    order, and a close on the first that reached the stop or the target
    (settle()). Until 19-09-2026 a restart forgot both: the trade never reached
    Kelly's tally or the day's guard, and an order that filled was adopted as a
    trade of unknown origin — with the oldest stop listed, which could be
    another trade's.`:`
    If the trade it had closed at the exchange while it was stopped, main()
    goes on from the last bar the last run handled (book.last), and settle()
    finds the bar that closed it and the price, as the running bot would have
    at that bar's close. Until 19-09-2026 a restart forgot it: its P&L never
    reached Kelly's tally or the day's guard.`}

    The day's count and loss are kept too, so a restart does not reopen a day
    the guards had closed.
    """
    book.position = pos
    if not LIVE:
        return
    try:
        with open(STATE_FILE) as f:
            state = json.load(f)
    except FileNotFoundError:
        return
    except (OSError, ValueError) as e:
        print(f"  warning: could not read {STATE_FILE} ({e}); starting its tally afresh", file=sys.stderr)
        return
    if state.get("coin") != COIN:
        return
    book.equity = float(state.get("equity", book.equity))
    book.wins, book.losses = int(state.get("wins", 0)), int(state.get("losses", 0))
    book.sum_win, book.sum_loss = float(state.get("sum_win", 0.0)), float(state.get("sum_loss", 0.0))
    if state.get("day"):
        book.day = state["day"]
        book.trades_today = int(state.get("trades_today", 0))
        book.day_pnl = float(state.get("day_pnl", 0.0))
        book.day_start_equity = float(state.get("day_start_equity", book.day_start_equity))
${r?`    cut = state.get("cut_off") or {}
    if cut:
        book.peak = float(cut.get("peak", book.peak))
        book.streak = int(cut.get("streak", 0))
        book.week = cut.get("week")
        book.week_start_equity = float(cut.get("week_start_equity", book.week_start_equity))
        book.week_pnl = float(cut.get("week_pnl", 0.0))
        book.halted = cut.get("halted")
    if KILL_SWITCH_RESET and book.halted:
        print("  account cut-off reset: this bot trades again. Set KILL_SWITCH_RESET back to False.")
        book.halted, book.peak, book.streak = None, book.equity, 0
    elif book.halted:
        print(f"  the account cut-off tripped ({book.halted['why']}): this bot opens nothing more.", file=sys.stderr)
`:""}    book.last = state.get("last")
    saved = state.get("position") or {}${e?`
    waiting = state.get("pending")`:""}
    if pos is not None and saved.get("side") == pos.side and saved.get("opened"):
        pos.opened = int(saved["opened"])
        # The exchange gives the entry and the resting stop as it rounded them;
        # the last run kept the backtest's own figures. The same trade is
        # managed from those: break-even is measured from the entry, and a
        # 150.45 the exchange reports may be the backtest's 150.45000000000002,
        # which a bar 10 pips above 150.45 has not advanced 10 pips from.
        # Within one tick is the same figure, rounded: the exchange cannot move
        # it further than that.
        entry = float(saved.get("entry", pos.entry))
        if abs(entry - pos.entry) < tick_step(entry):
            pos.entry = pos.best = entry
            target = float(saved.get("target", pos.target))
            if abs(target - pos.target) < tick_step(target):
                pos.target = target
            stop = float(saved.get("stop", pos.stop))
            if abs(stop - pos.stop) < tick_step(stop):
                pos.stop = stop
        best = float(saved.get("best", pos.entry))
        if (best - pos.best) * pos.sign > 0:
            pos.best = best
        pos.moved_to_break_even = pos.moved_to_break_even or bool(saved.get("moved_to_break_even"))
        pos.moved_on = saved.get("moved_on")
        # When the moved stop went to the exchange: only if it is still that order.
        if saved.get("stop_oid") is not None and saved.get("stop_oid") == pos.stop_oid:
            pos.stop_moved_on = saved.get("stop_moved_on")${e?`
    elif pos is not None and not saved and waiting and waiting.get("side") == pos.side:
        book.position = None                   # the order filled: fill_of() takes it at the next bar
        print(f"  that is its {ENTRY_KIND} order, filled while it was stopped.")`:""}
    elif pos is None and saved.get("entry") is not None and book.last is not None:
        gone = Position(saved["side"], float(saved["entry"]), float(saved["size"]))
        gone.stop, gone.target = float(saved["stop"]), float(saved["target"])
        gone.stop_oid, gone.target_oid = saved.get("stop_oid"), saved.get("target_oid")
        gone.stop_at = saved.get("stop_at") if "stop_at" in saved else resting(gone.side, "sl", gone.stop)
        gone.target_at = saved.get("target_at") if "target_at" in saved else resting(gone.side, "tp", gone.target)
        gone.opened = saved.get("opened")
        gone.best = float(saved.get("best", gone.entry))
        gone.moved_to_break_even = bool(saved.get("moved_to_break_even"))
        gone.moved_on, gone.stop_moved_on = saved.get("moved_on"), saved.get("stop_moved_on")
        gone.gone = True
        book.position = gone
        print(f"  its {gone.side} at {gone.entry:.6g} closed at the exchange while it was stopped; "
              f"settling it from the bars since.")
    elif pos is not None:
        print("  when it opened is not on record here: the time exits count from the next bar.")${e?`
    if waiting and book.position is None:
        p = Pending(waiting["side"], float(waiting["price"]), float(waiting["size"]), int(waiting["placed"]))
        p.oid, p.grouped = waiting.get("oid"), bool(waiting.get("grouped"))
        p.guarded, p.at_market = bool(waiting.get("guarded")), bool(waiting.get("at_market"))
        p.withdrawn = bool(waiting.get("withdrawn"))
        book.pending = p
        print(f"  its {ENTRY_KIND} order at {p.price:.6g} is still on record; watching it.")`:""}


def stopped(book):
    if book.position is not None:
        print("\\nStopped, and the position is STILL OPEN. Its stop and target "
              "are resting at the exchange; nothing here is watching the "
              "trail any more.", file=sys.stderr)${e?`
    elif book.pending is not None and LIVE:
        print("\\nStopped, and the entry order is STILL RESTING at the exchange. "
              "Run this again to go on managing it, or cancel it by hand: "
              "nothing here will cancel it when its time is up.", file=sys.stderr)
        if not book.pending.grouped and not book.pending.guarded:
            # Hyperliquid refused its stop and target attached, and watch_entry()
            # puts them on when it sees the fill. Nothing is watching now.
            print("  It rests ALONE, with NO stop or target attached: if it fills before this "
                  "runs again, the position it opens has no stop.", file=sys.stderr)`:""}
    else:
        print("\\nStopped.")


def tend(book):
    """What the loop does between bars: the trade's stop and target back where
    they belong if a request failed${e?", and the entry left alone watched until it fills":""}.
    Nothing to send, nothing sent."""
    if not LIVE:
        return${e?`
    watch_entry(book)`:""}
    pos = book.position
    if pos is not None and not pos.gone and pos.closes is None and not protected(pos):
        keep_protected(pos)


def needs_looking(book):
    """Is there something the loop must look at every few seconds rather than
    once a bar?"""
    pos = book.position
    return LIVE and (${e?"watching(book) or ":""}(pos is not None and not pos.gone and pos.closes is None
                                                           and not protected(pos)))


def due(last_seen):
    """Has the bar after the last one read had time to close?"""
    if last_seen is None:
        return True
    return time.time() >= (last_seen + 2 * BAR_MS) / 1000 + CLOSE_DELAY_SECONDS


def seconds_to_wait(last_seen, book):
    """Until just after the next bar closes, so its order goes out as close to
    that close as the network allows.

    Until 19-09-2026 this slept a tenth of a bar between looks, so an entry
    could go out that long after the close the backtest decided at: six minutes
    on H1, two hours and twenty-four on D1.
    """
    now = time.time()
    if last_seen is None:
        wait = POLL_SECONDS                    # nothing read yet: a first look failed
    else:
        when = (last_seen + 2 * BAR_MS) / 1000 + CLOSE_DELAY_SECONDS
        wait = when - now if now < when else (RETRY_SECONDS if now - when < 120 else POLL_SECONDS)
    if needs_looking(book):
        wait = min(wait, RETRY_SECONDS)
    return max(1.0, wait)


def main():
    print(f"{COIN} {INTERVAL} \xb7 prices: mainnet \xb7 orders: {'MAINNET' if MAINNET else 'testnet'} \xb7 "
          f"{'LIVE' if LIVE else 'DRY RUN'}")
    if LIVE and MAINNET:
        print("Trading with real money. Ctrl+C to stop.")
${t?`    if not check_references():
        return
`:""}    if not check_chart():
        return
    book = Book(STARTING_BALANCE)
    resume(book, adopt())
    # Where the last run left off. The bars after it are handled, and that one
    # is not handled again: until 19-09-2026 a restart handled once more the
    # bar the last run had just handled — break-even and the trail measured on
    # the range of the bar the trade opened on, before it opened, and, if the
    # stop had filled meanwhile, the same signal traded twice. Dry, or on a
    # first start, it is None: the newest bar only.
    last_seen = book.last
    checked = False

    while True:
        try:
            tend(book)
            if due(last_seen):
                candles = fetch_candles()
                if len(candles) < 60:
                    print("Not enough bars yet; waiting.")
                elif last_seen is None or int(candles[-1]["t"]) > last_seen:
                    bar = candles[-1]
                    stamp = int(bar["t"])
                    if not checked and not check_pip(float(bar["c"])):
                        return
${t?`                    # The other series, as they stood when this bar closed. Fetched
                    # only now, once per new bar: each one is a request. And
                    # \`last_seen\` moves only once all have arrived: if one fails,
                    # this same bar is tried again instead of being skipped.
                    until = bar_close(stamp, PRIMARY_MINUTES)
                    refs = {sid: fetch_reference(sid, until) for sid in REFERENCES}
`:""}                    ind = build(candles${o})
                    i = len(candles) - 1
                    if not checked:
                        checked = True
                        if not check_warmup(candles, ind${o}):
                            return
                    # A trade opens on the bar that has just closed, or not at all:
                    # read later than ENTRY_WINDOW_SECONDS after its close — a first
                    # start in the middle of the next bar, a long outage — the signal
                    # is not traded at a price the backtest never saw.
                    fresh = time.time() - (stamp + BAR_MS) / 1000 <= ENTRY_WINDOW_SECONDS
                    if not fresh:
                        print(f"  the {INTERVAL} bar of {time.strftime('%H:%M', time.gmtime(stamp / 1000))} UTC "
                              f"closed {(time.time() - (stamp + BAR_MS) / 1000) / 60:.0f} min ago: too late to "
                              f"trade its signal. The next bar that closes counts.")${t?`
                    fresh = references_fresh(refs, ind, i, until) and fresh`:""}
                    try:
                        on_new_bars(book, candles, ind, last_seen, new_entries=fresh)
                    finally:
                        last_seen = book.last
                        save_state(book)
        except KeyboardInterrupt:
            stopped(book)
            return
        except Exception as e:  # a network blip must not kill the bot
            print(f"  warning: {e}", file=sys.stderr)
        try:
            time.sleep(seconds_to_wait(last_seen, book))
        except KeyboardInterrupt:
            stopped(book)
            return


if __name__ == "__main__":
    main()
`}(eD,eb,eC)))}`}}let j=5e3;function q(e){let t=e.entry??s.DEFAULT_ENTRY_ORDER;return{kind:"MARKET"===t.kind?"MARKET":"STOP"===t.kind?"STOP":"LIMIT",offsetPips:t.offsetPips,expiryBars:t.expiryBars}}function V(e,t,r){let o=Number.isFinite(t)?Math.max(1,Math.floor(t)):1,i=()=>o>=1e4?[Math.floor(o/1e4)||12,Math.floor(o%1e4/100)||26,o%100||9]:o>=100?[Math.floor(o/100)||12,o%100||26,9]:[12,26,9];switch(e){case"CLOSE":case"OPEN":case"HIGH":case"LOW":case"RANGE":case"BODY":case"HOUR":case"DAY_OF_WEEK":return 1;case"PREV_CLOSE":return 2;case"SMA":case"EMA":case"SMMA":case"LWMA":case"STDDEV":case"WILLIAMS_R":case"CCI":case"HIGHEST":case"LOWEST":return o;case"RSI":case"ATR":case"ROC":case"DEMARKER":case"MFI":case"RVI":case"STOCH_K":return o+1;case"STOCH_D":return o+3;case"ADX":return 2*o+1;case"TRIX":return 3*o+1;case"CHAIKIN_VOL":return o+11;case"MACD":return i()[1];case"MACD_SIGNAL":case"MACD_HIST":{let[,e,t]=i();return e+t}case"BB_UPPER":case"BB_MIDDLE":case"BB_LOWER":case"BB_WIDTH":return o>=100&&Math.floor(o/100)||20;case"KELTNER_UPPER":case"KELTNER_LOWER":return o>=100?Math.max(Math.floor(o/100)||20,(o%100||10)+1):20;case"ICHIMOKU_TENKAN":return 9;case"ICHIMOKU_KIJUN":return 26;case"ICHIMOKU_SENKOU_A":return 26+f.ICHIMOKU_DESPLAZAMIENTO;case"ICHIMOKU_SENKOU_B":return 52+f.ICHIMOKU_DESPLAZAMIENTO;case"AO":return 34;case"AC":return 39;case"PSAR":return 50;case"SESSION_HIGH":case"SESSION_LOW":case"SESSION_OPEN":case"SESSION_CLOSE":return Math.ceil(2880/Math.max(1,r))+1;default:return 3}}function z(e){return null!=e&&Number.isInteger(e)&&e>=0&&e<=23?String(e):"None"}function G(e){let t=z(e.mm.tradeFromHourUtc),r=z(e.mm.tradeToHourUtc);return"None"===t||"None"===r||t===r?null:{desde:Number(t),hasta:Number(r)}}let Y=`

# ── The order left waiting ───────────────────────────────────────────────────
def opened_past(p, price):
    """Whether a price is already beyond the order's level: above a buy stop or
    a sell limit, below a sell stop or a buy limit."""
    above = (p.side == "BUY") if ENTRY_KIND == "STOP" else (p.side == "SELL")
    return price > p.price if above else price < p.price


def touched(p, high, low):
    """Did this bar reach the level? A stop is reached from the near side — a
    buy stop sits above, so the high gets to it — and a limit from the far one.
    Exactly at the level counts, as it does for the stop and the target."""
    if ENTRY_KIND == "STOP":
        return reaches(high, p.price) if p.side == "BUY" else falls_to(low, p.price)
    return falls_to(low, p.price) if p.side == "BUY" else reaches(high, p.price)


def place_entry(book, side, close, stamp):
    """Leaves the entry at the level the backtest used, sized as it sized it.

    A STOP goes with the move — above the close to buy — and a LIMIT against
    it, waiting for the pull-back. The size is fixed now because the order has
    to carry one; the backtest computes it on the fill, and while an order waits
    nothing can close, so it is the same figure.
    """
    offset = ENTRY_OFFSET_PIPS * PIP_SIZE
    above = (side == "BUY") if ENTRY_KIND == "STOP" else (side == "SELL")
    price = close + (offset if above else -offset)
    size = units_for(compute_lots(book, price))
    if size <= 0:
        print(f"  the size rounds to zero at this coin's precision; no order left.", file=sys.stderr)
        return None
    p = Pending(side, price, size, stamp)
    print(f"  {ENTRY_KIND} {side} {size} {COIN} @ {price:.6g}, for {p.last:g} bar(s)"
          f"  \xb7  stop {p.stop:.6g}  \xb7  target {p.target:.6g}")
    if not LIVE:
        return p
    if not ADDRESS or not SECRET:
        print("  MISSING key: export HL_ACCOUNT_ADDRESS and HL_SECRET_KEY.", file=sys.stderr)
        return None

    # Already past the level? A stop that has been touched is a market order;
    # sending it as a trigger on the wrong side would be sending another order.
    # Exactly at the level is touched, as the backtest counts it: whether the
    # exchange fires a trigger resting right on the price is not something to
    # leave the entry to.
    mid = market_price()
    past = mid is not None and (reaches(mid, price) if side == "BUY" else falls_to(mid, price))
    if ENTRY_KIND == "STOP" and past:
        print(f"  the price ({mid:.6g}) is already past it: entering at the market, as a "
              f"touched stop does, and as the backtest does at this bar's open.")
        pos = open_position(side, price, size)
        if pos is None:
            return None
        p.at_market = True
        p.guarded = True
        return p

    parent = entry_request(p)
    children = [protect_request(p, p.stop, "sl"), protect_request(p, p.target, "tp")]
    try:
        result = exchange().bulk_orders([parent] + children, grouping="normalTpsl")
        statuses = result["response"]["data"]["statuses"]
    except Exception as e:
        result, statuses = e, []
    first = statuses[0] if statuses else None
    refused = not statuses or any(isinstance(s, dict) and "error" in s for s in statuses)
    if not refused:
        p.oid = (first.get("resting") or first.get("filled") or {}).get("oid") if isinstance(first, dict) else None
        p.grouped = True
        return p

    # Refused with its stop and target attached. The part that did rest comes
    # off, and the order goes alone; it is watched every few seconds and
    # protected the moment it fills.
    if isinstance(first, dict) and "resting" in first:
        _cancel(first["resting"]["oid"], "the refused entry")
    print(f"  Hyperliquid refused the entry with its stop and target attached ({result}). "
          f"Sending it alone, and watching it every {RETRY_SECONDS} s until it fills.", file=sys.stderr)
    try:
        alone = exchange().order(COIN, side == "BUY", size, parent["limit_px"], parent["order_type"],
                                 reduce_only=False)
        statuses = alone["response"]["data"]["statuses"]
        first = statuses[0]
    except Exception as e:
        notify(f"{COIN}: the entry was not placed ({e}).", key="entry")
        return None
    if not isinstance(first, dict) or "error" in first:
        notify(f"{COIN}: the entry was not placed ({first}).", key="entry")
        return None
    p.oid = (first.get("resting") or first.get("filled") or {}).get("oid")
    return p


def managed_from(p, entry):
    """The entry price a trade that came from the waiting order is managed from.

    Filled at the order's own level, it is the level as the backtest computed
    it, not the exchange's rounding of it. The backtest put the order at the
    close plus the offset — 150.45000000000002 — and measures break-even from
    there; the exchange fills it at 150.45. A bar whose high is exactly 10 pips
    above 150.45 is 9.999999999997 pips above the backtest's entry, and
    break-even at 10 does not fire there. Measured from the exchange's price it
    did, and the trade went another way (19-09-2026). Filled anywhere else —
    a gap, slippage — the price it really got is the one that counts.
    """
    if entry == resting(p.side, "entry", p.price):
        return p.price
    return entry


def entry_request(p):
    px = resting(p.side, "entry", p.price)
    if ENTRY_KIND == "LIMIT":
        order_type = {"limit": {"tif": "Gtc"}}
    else:
        # A trigger on the far side of the price: "sl" on a buy fires when the
        # price rises to it, on a sell when it falls to it — which is what a
        # stop entry is. Hyperliquid triggers it on its mark price.
        order_type = {"trigger": {"triggerPx": px, "isMarket": True, "tpsl": "sl"}}
    return {"coin": COIN, "is_buy": p.side == "BUY", "sz": p.size, "limit_px": px,
            "order_type": order_type, "reduce_only": False}


def protect_request(p, price, kind):
    px = resting(p.side, kind, price)
    return {"coin": COIN, "is_buy": p.side == "SELL", "sz": p.size, "limit_px": px,
            "order_type": {"trigger": {"triggerPx": px, "isMarket": True, "tpsl": kind}},
            "reduce_only": True}


def order_status(oid):
    """What became of one order: "open", "filled", "canceled", "triggered"…"""
    try:
        r = info({"type": "orderStatus", "user": ADDRESS, "oid": oid})
    except Exception as e:
        print(f"  warning: could not read order {oid} ({e})", file=sys.stderr)
        return None
    order = r.get("order") if isinstance(r, dict) else None
    return str(order.get("status")) if isinstance(order, dict) else str(r.get("status"))


def guard(pos):
    """The stop and the target of a trade that just opened from a waiting
    order: the ones that came with it if they are at the right levels,
    measured from where it really filled; new ones where they are missing or
    somewhere else. The new ones go on before the old ones come off."""
    pos.stop_oid, pos.stop_at, pos.target_oid, pos.target_at = existing_triggers()
    keep_protected(pos)


def fill_of(p, high, low, later=False, opened=None, first=False, gap=False):
    """Did the order waiting fill on this bar? ("FILLED", Position),
    ("WAITING", None) or ("GONE", None).

    Dry, when the bar reached the level, and at the level — or at the bar's
    open (\`opened\`) when it opened beyond the level on the bar right after the
    order went out (\`first\`), whose first price is where it was placed, or
    after a gap in the bars (\`gap\`): no exchange rests an order already
    passed, and a live one fills at the first price there was. As the
    backtest does since 29-09-2026. Live, the exchange
    says: a position means it filled — all of it or part, and a part is taken
    as the trade, with the rest cancelled, because the backtest has no half
    fills; flat with the order filled means it filled and was closed again on
    this same bar, by its stop or its target.

    \`later\`: bars after this one have closed too, and the exchange's answer
    is about now, not about this bar. A bar that did not reach the level did
    not fill the order, whatever happened after it (on_new_bars()).
    """
    if not LIVE:
        if not touched(p, high, low):
            return ("WAITING", None)
        at_open = opened is not None and (first or gap) and opened_past(p, opened)
        return ("FILLED", Position(p.side, opened if at_open else p.price, p.size))
    if later and not touched(p, high, low):
        return ("WAITING", None)
    try:
        size, entry = held()
    except Exception as e:
        print(f"  warning: could not read the position ({e})", file=sys.stderr)
        return ("WAITING", None)
    if abs(size) > 1e-12:
        if p.oid is not None and order_status(p.oid) == "open":
            _cancel(p.oid, "the rest of a part-filled entry")
        pos = Position("BUY" if size > 0 else "SELL", managed_from(p, entry), abs(size))
        guard(pos)
        return ("FILLED", pos)
    status = "filled" if p.at_market else order_status(p.oid) if p.oid is not None else None
    if status == "filled":
        # Filled and already closed: by the stop or the target that went with
        # it, which rested at these prices.
        pos = Position(p.side, p.price, p.size)
        pos.stop_at = resting(p.side, "sl", pos.stop)
        pos.target_at = resting(p.side, "tp", pos.target)
        return ("FILLED", pos)
    if status in ("open", "triggered", None):
        return ("WAITING", None)
    print(f"  the {ENTRY_KIND} order is gone without filling ({status}).", file=sys.stderr)
    return ("GONE", None)


def withdraw(p):
    """Cancels the order at the end of its last bar. Returns the Position if it
    filled before the cancel landed, which the backtest never allows."""
    if not LIVE:
        return None
    if p.oid is not None:
        _cancel(p.oid, "the expired entry")
    try:
        size, entry = held()
    except Exception as e:
        print(f"  warning: could not read the position ({e})", file=sys.stderr)
        return None
    if abs(size) < 1e-12:
        # The stop and the target that came with it do not go with it.
        # Hyperliquid lists them as orders of their own from the moment the
        # entry rests, and cancelling an entry that never filled leaves them
        # listed: in public order histories on 19-09-2026, two of two were still
        # there 13.8 hours and 6.9 days later. Left there, the next trade's
        # restart would find a stop that is not its own.
        clear_leftovers()
        return None
    pos = Position("BUY" if size > 0 else "SELL", managed_from(p, entry), abs(size))
    pos.stop_oid, pos.stop_at, pos.target_oid, pos.target_at = existing_triggers()
    return pos


def watching(book):
    """Live, an entry resting: it has to be looked at every few seconds.
    Without its stop and target, so they go on as soon as it fills. With them,
    because they are measured from the order's price, and one that fills
    elsewhere — a gap, slippage — has them somewhere else until they move to
    where it filled, as the backtest measures them (29-09-2026: until then they
    stayed there a whole bar)."""
    p = book.pending
    return LIVE and p is not None and not p.guarded


def watch_entry(book):
    if not watching(book):
        return
    try:
        size, entry = held()
    except Exception as e:
        print(f"  warning: could not read the position ({e})", file=sys.stderr)
        return
    if abs(size) < 1e-12:
        return
    p = book.pending
    pos = Position("BUY" if size > 0 else "SELL", managed_from(p, entry), abs(size))
    if p.grouped:
        if pos.entry != p.price:
            print(f"  the entry filled at {entry:.6g}, not at its price: moving its stop and target to that fill.")
            guard(pos)
    else:
        print(f"  the entry filled at {entry:.6g}: putting its stop and target on now.")
        protect(pos)
    p.guarded = True`,J={M1:{interval:"1m",minutes:1},M3:{interval:"3m",minutes:3},M5:{interval:"5m",minutes:5},M15:{interval:"15m",minutes:15},M30:{interval:"30m",minutes:30},H1:{interval:"1h",minutes:60},H2:{interval:"2h",minutes:120},H4:{interval:"4h",minutes:240},H8:{interval:"8h",minutes:480},H12:{interval:"12h",minutes:720},D1:{interval:"1d",minutes:1440}},Q={M1:{fetch:"1m",fetchMinutes:1,minutes:1},M3:{fetch:"3m",fetchMinutes:3,minutes:3},M5:{fetch:"5m",fetchMinutes:5,minutes:5},M15:{fetch:"15m",fetchMinutes:15,minutes:15},M30:{fetch:"30m",fetchMinutes:30,minutes:30},H1:{fetch:"1h",fetchMinutes:60,minutes:60},H2:{fetch:"2h",fetchMinutes:120,minutes:120},H3:{fetch:"1h",fetchMinutes:60,minutes:180},H4:{fetch:"4h",fetchMinutes:240,minutes:240},H6:{fetch:"1h",fetchMinutes:60,minutes:360},H8:{fetch:"8h",fetchMinutes:480,minutes:480},H12:{fetch:"12h",fetchMinutes:720,minutes:720},D1:{fetch:"1d",fetchMinutes:1440,minutes:1440},W1:{fetch:"1d",fetchMinutes:1440,minutes:10080},MN:{fetch:"1d",fetchMinutes:1440,minutes:43200}};function Z(e,t){return[["times",'    times = [int(c["t"]) for c in candles]'],["opens",'    opens = [float(c["o"]) for c in candles]'],["highs",'    highs = [float(c["h"]) for c in candles]'],["lows",'    lows = [float(c["l"]) for c in candles]'],["closes",'    closes = [float(c["c"]) for c in candles]'],["volumes",'    volumes = [float(c["v"]) for c in candles]']].filter(([r])=>"closes"===r||"times"===r&&t||e.includes(r)).map(([,e])=>e).join("\n")}function ee(e){return e.replace(/[\r\n\u2028\u2029]+/g," ")}function et(e,t,r,o=79){let i=[],a=t,s=!0;for(let t of ee(e).split(/\s+/).filter(Boolean))!s&&a.length+1+t.length>o&&(i.push(a),a=r,s=!0),a+=(s?"":" ")+t,s=!1;return i.push(a),i}let er=`def build(candles):
    """The indicators these rules need, computed once."""`,eo=RegExp("[\\u0000-\\u001F\\u007F-\\u009F\\u2028\\u2029]+","g");function ei(e){return("string"==typeof e?e:null==e?"":String(e)).replace(eo," ").replace(/\*\//g,"* /").replace(/\\/g,"/").replace(/["`]/g,"'").replace(/\s+/g," ").trim().slice(0,120)}let ea=/^[A-Za-z0-9][A-Za-z0-9._:/-]{0,30}$/,es=/^[A-Za-z0-9_-]{1,40}$/;function en(e){return"number"==typeof e&&Number.isFinite(e)}function el(e,t){return void 0===e||(null===e?t:en(e))}function ed(e,t){return e?en(e.period)?en(e.barsAgo)?null:`${t} bars-ago`:`${t} period`:null}function eh(e){let t=ec(e.left),r=e.right?.kind==="indicator"?{kind:"indicator",ref:ec(e.right.ref)}:e.right;return{...e,left:t,right:r}}function ec(e){return void 0===e.label?e:{...e,label:ei(e.label)}}function eu(e){return e?{...e,conditions:(e.conditions??[]).map(eh)}:e}e.s(["sanearParaExportar",0,function(e,t){let r=function(e){for(let[t,r]of[["lot size",e.lotSize],["starting balance",e.startingBalance],["stop loss",e.risk?.stopLossPips],["take profit",e.risk?.takeProfitPips],["risk per trade",e.risk?.riskPerTradePct],["max open positions",e.risk?.maxOpenPositions],["trailing stop pips",e.mm?.trailingStopPips],["trailing ATR period",e.mm?.trailingStopAtrPeriod],["trailing ATR multiplier",e.mm?.trailingStopAtrMultiplier],["break-even pips",e.mm?.breakEvenPips],["max daily loss",e.mm?.maxDailyLossPct],["max trades per day",e.mm?.maxTradesPerDay]])if(!en(r))return t;if(!el(e.mm?.maxBarsInTrade,!1))return"max bars in trade";if(!el(e.mm?.maxMinutesInTrade,!1))return"max minutes in trade";if(!el(e.mm?.closeAtHourUtc,!0))return"close-at-hour";if(!el(e.mm?.tradeFromHourUtc,!0))return"trading hours from";if(!el(e.mm?.tradeToHourUtc,!0))return"trading hours to";if(!el(e.mm?.closeOnFridayHourUtc,!0))return"Friday close hour";if(!el(e.mm?.killMaxDrawdownPct,!1))return"cut-off drawdown";if(!el(e.mm?.killMaxConsecutiveLosses,!1))return"cut-off losing streak";if(!el(e.mm?.killMaxWeeklyLossPct,!1))return"cut-off weekly loss";if(!el(e.risk?.stopLossFactor,!1))return"stop loss factor";if(!el(e.risk?.takeProfitFactor,!1))return"take profit factor";if(!el(e.risk?.stopAtrPeriod,!1))return"stop ATR period";if(e.entry){if(!en(e.entry.offsetPips))return"entry offset";if(!en(e.entry.expiryBars))return"entry expiry"}for(let t of[e.entryLong,e.entryShort,e.exit,l(e)])for(let e of t?.conditions??[]){let t=function(e){let t=ed(e.left,"an indicator's");if(t)return t;let r=e.right;if(!r)return null;if("constant"===r.kind){if("number"!=typeof r.value)return"a threshold"}else if("indicator"===r.kind)return ed(r.ref,"an indicator's");return null}(e);if(t)return t}return null}(e);if(r)return{ok:!1,reason:"A field this strategy exports as a number is not a finite number. It may have arrived as text from an edited file. Fix it in the builder or import a clean file, and export again.",detail:r};let o=[];for(let r of(ea.test(e.symbol??"")||o.push(`symbol ${JSON.stringify(e.symbol)}`),w(e,t)))es.test(r.id??"")||o.push(`series id ${JSON.stringify(r.id)}`),ea.test(r.symbol??"")||o.push(`series ${r.id} symbol ${JSON.stringify(r.symbol)}`);return o.length>0?{ok:!1,reason:"A symbol or reference-series name in this strategy has characters that cannot be written safely into an exported file. Rename it with letters, digits and the usual market punctuation (a dot, a slash, a colon or a dash) and export again.",detail:o.join(", ")}:{ok:!0,saneada:{strategy:{...e,name:ei(e.name),entryLong:eu(e.entryLong),entryShort:eu(e.entryShort),exit:eu(e.exit)},referencias:t}}}],10382),e.s(["comentariosDeLineaJava",0,function(e){let t="",r=0;for(;r<e.length;){if(e.startsWith("//",r)){let o=e.indexOf("\n",r),i=o<0?e.length:o;t+=e.slice(r,i),r=i;continue}if('"'===e[r]||"'"===e[r]){let o=function(e,t){if(e.startsWith('"""',t)){let r=e.indexOf('"""',t+3);return r<0?e.length:r+3}let r=e[t],o=t+1;for(;o<e.length&&e[o]!==r&&"\n"!==e[o];)o+="\\"===e[o]?2:1;return Math.min(e.length,o+1)}(e,r);t+=e.slice(r,o),r=o;continue}if(!e.startsWith("/*",r)){t+=e[r],r++;continue}let o=e.indexOf("*/",r+2),i=o<0?e.length:o+2,a=e.slice(r,i),s=e.lastIndexOf("\n",r-1)+1,n=e.slice(s,r),l=e.indexOf("\n",i),d=e.slice(i,l<0?e.length:l),h=""===n.trim()&&""===d.trim(),c=a.includes("\n")||a.length>160;if(o<0||!h||!c){t+=a,r=i;continue}t+=(function(e){let t=e.split("\n"),r=t.map((e,r)=>{let o=e.trim();return 0===r&&(o=o.replace(/^\/\*\*?/,"")),r===t.length-1&&(o=o.replace(/\*\/$/,"")),r>0&&(o=o.replace(/^\*(?!\/)/,"")),(o=o.trimEnd()).startsWith(" ")?o.slice(1):o});for(;r.length>0&&""===r[0].trim();)r.shift();for(;r.length>0&&""===r[r.length-1].trim();)r.pop();return r})(a).map((e,t)=>(0===t?"":n)+(e?`// ${e}`:"//")).join("\n"),r=i+d.length}return t}],79206)}]);