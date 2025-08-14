var U1 = E((nR9) => {
    var wB1 = Symbol.for("react.element"),
        kR9 = Symbol.for("react.portal"),
        _R9 = Symbol.for("react.fragment"),
        xR9 = Symbol.for("react.strict_mode"),
        vR9 = Symbol.for("react.profiler"),
        bR9 = Symbol.for("react.provider"),
        fR9 = Symbol.for("react.context"),
        hR9 = Symbol.for("react.forward_ref"),
        gR9 = Symbol.for("react.suspense"),
        uR9 = Symbol.for("react.memo"),
        mR9 = Symbol.for("react.lazy"),
        gp0 = Symbol.iterator;

    function dR9(A) {
        if (A === null || typeof A !== "object") return null;
        return A = gp0 && A[gp0] || A["@@iterator"], typeof A === "function" ? A : null
    }
    var dp0 = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        cp0 = Object.assign,
        lp0 = {};

    function Ap(A, B, Q) {
        this.props = A, this.context = B, this.refs = lp0, this.updater = Q || dp0
    }
    Ap.prototype.isReactComponent = {};
    Ap.prototype.setState = function(A, B) {
        if (typeof A !== "object" && typeof A !== "function" && A != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, A, B, "setState")
    };
    Ap.prototype.forceUpdate = function(A) {
        this.updater.enqueueForceUpdate(this, A, "forceUpdate")
    };

    function pp0() {}
    pp0.prototype = Ap.prototype;

    function Gp1(A, B, Q) {
        this.props = A, this.context = B, this.refs = lp0, this.updater = Q || dp0
    }
    var Fp1 = Gp1.prototype = new pp0;
    Fp1.constructor = Gp1;
    cp0(Fp1, Ap.prototype);
    Fp1.isPureReactComponent = !0;
    var up0 = Array.isArray,
        ip0 = Object.prototype.hasOwnProperty,
        Ip1 = {
            current: null
        },
        np0 = {
            key: !0,
            ref: !0,
            __self: !0,
            __source: !0
        };

    function ap0(A, B, Q) {
        var Z, D = {},
            G = null,
            F = null;
        if (B != null)
            for (Z in B.ref !== void 0 && (F = B.ref), B.key !== void 0 && (G = "" + B.key), B) ip0.call(B, Z) && !np0.hasOwnProperty(Z) && (D[Z] = B[Z]);
        var I = arguments.length - 2;
        if (I === 1) D.children = Q;
        else if (1 < I) {
            for (var Y = Array(I), W = 0; W < I; W++) Y[W] = arguments[W + 2];
            D.children = Y
        }
        if (A && A.defaultProps)
            for (Z in I = A.defaultProps, I) D[Z] === void 0 && (D[Z] = I[Z]);
        return {
            $$typeof: wB1,
            type: A,
            key: G,
            ref: F,
            props: D,
            _owner: Ip1.current
        }
    }

    function cR9(A, B) {
        return {
            $$typeof: wB1,
            type: A.type,
            key: B,
            ref: A.ref,
            props: A.props,
            _owner: A._owner
        }
    }

    function Yp1(A) {
        return typeof A === "object" && A !== null && A.$$typeof === wB1
    }

    function lR9(A) {
        var B = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + A.replace(/[=:]/g, function(Q) {
            return B[Q]
        })
    }
    var mp0 = /\/+/g;

    function Dp1(A, B) {
        return typeof A === "object" && A !== null && A.key != null ? lR9("" + A.key) : B.toString(36)
    }

    function oX1(A, B, Q, Z, D) {
        var G = typeof A;
        if (G === "undefined" || G === "boolean") A = null;
        var F = !1;
        if (A === null) F = !0;
        else switch (G) {
            case "string":
            case "number":
                F = !0;
                break;
            case "object":
                switch (A.$$typeof) {
                    case wB1:
                    case kR9:
                        F = !0
                }
        }
        if (F) return F = A, D = D(F), A = Z === "" ? "." + Dp1(F, 0) : Z, up0(D) ? (Q = "", A != null && (Q = A.replace(mp0, "$&/") + "/"), oX1(D, B, Q, "", function(W) {
            return W
        })) : D != null && (Yp1(D) && (D = cR9(D, Q + (!D.key || F && F.key === D.key ? "" : ("" + D.key).replace(mp0, "$&/") + "/") + A)), B.push(D)), 1;
        if (F = 0, Z = Z === "" ? "." : Z + ":", up0(A))
            for (var I = 0; I < A.length; I++) {
                G = A[I];
                var Y = Z + Dp1(G, I);
                F += oX1(G, B, Q, Y, D)
            } else if (Y = dR9(A), typeof Y === "function")
                for (A = Y.call(A), I = 0; !(G = A.next()).done;) G = G.value, Y = Z + Dp1(G, I++), F += oX1(G, B, Q, Y, D);
            else if (G === "object") throw B = String(A), Error("Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead.");
        return F
    }

    function rX1(A, B, Q) {
        if (A == null) return A;
        var Z = [],
            D = 0;
        return oX1(A, Z, "", "", function(G) {
            return B.call(Q, G, D++)
        }), Z
    }

    function pR9(A) {
        if (A._status === -1) {
            var B = A._result;
            B = B(), B.then(function(Q) {
                if (A._status === 0 || A._status === -1) A._status = 1, A._result = Q
            }, function(Q) {
                if (A._status === 0 || A._status === -1) A._status = 2, A._result = Q
            }), A._status === -1 && (A._status = 0, A._result = B)
        }
        if (A._status === 1) return A._result.default;
        throw A._result
    }
    var uJ = {
            current: null
        },
        tX1 = {
            transition: null
        },
        iR9 = {
            ReactCurrentDispatcher: uJ,
            ReactCurrentBatchConfig: tX1,
            ReactCurrentOwner: Ip1
        };

    function sp0() {
        throw Error("act(...) is not supported in production builds of React.")
    }
    nR9.Children = {
        map: rX1,
        forEach: function(A, B, Q) {
            rX1(A, function() {
                B.apply(this, arguments)
            }, Q)
        },
        count: function(A) {
            var B = 0;
            return rX1(A, function() {
                B++
            }), B
        },
        toArray: function(A) {
            return rX1(A, function(B) {
                return B
            }) || []
        },
        only: function(A) {
            if (!Yp1(A)) throw Error("React.Children.only expected to receive a single React element child.");
            return A
        }
    };
    nR9.Component = Ap;
    nR9.Fragment = _R9;
    nR9.Profiler = vR9;
    nR9.PureComponent = Gp1;
    nR9.StrictMode = xR9;
    nR9.Suspense = gR9;
    nR9.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = iR9;
    nR9.act = sp0;
    nR9.cloneElement = function(A, B, Q) {
        if (A === null || A === void 0) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + A + ".");
        var Z = cp0({}, A.props),
            D = A.key,
            G = A.ref,
            F = A._owner;
        if (B != null) {
            if (B.ref !== void 0 && (G = B.ref, F = Ip1.current), B.key !== void 0 && (D = "" + B.key), A.type && A.type.defaultProps) var I = A.type.defaultProps;
            for (Y in B) ip0.call(B, Y) && !np0.hasOwnProperty(Y) && (Z[Y] = B[Y] === void 0 && I !== void 0 ? I[Y] : B[Y])
        }
        var Y = arguments.length - 2;
        if (Y === 1) Z.children = Q;
        else if (1 < Y) {
            I = Array(Y);
            for (var W = 0; W < Y; W++) I[W] = arguments[W + 2];
            Z.children = I
        }
        return {
            $$typeof: wB1,
            type: A.type,
            key: D,
            ref: G,
            props: Z,
            _owner: F
        }
    };
    nR9.createContext = function(A) {
        return A = {
            $$typeof: fR9,
            _currentValue: A,
            _currentValue2: A,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        }, A.Provider = {
            $$typeof: bR9,
            _context: A
        }, A.Consumer = A
    };
    nR9.createElement = ap0;
    nR9.createFactory = function(A) {
        var B = ap0.bind(null, A);
        return B.type = A, B
    };
    nR9.createRef = function() {
        return {
            current: null
        }
    };
    nR9.forwardRef = function(A) {
        return {
            $$typeof: hR9,
            render: A
        }
    };
    nR9.isValidElement = Yp1;
    nR9.lazy = function(A) {
        return {
            $$typeof: mR9,
            _payload: {
                _status: -1,
                _result: A
            },
            _init: pR9
        }
    };
    nR9.memo = function(A, B) {
        return {
            $$typeof: uR9,
            type: A,
            compare: B === void 0 ? null : B
        }
    };
    nR9.startTransition = function(A) {
        var B = tX1.transition;
        tX1.transition = {};
        try {
            A()
        } finally {
            tX1.transition = B
        }
    };
    nR9.unstable_act = sp0;
    nR9.useCallback = function(A, B) {
        return uJ.current.useCallback(A, B)
    };
    nR9.useContext = function(A) {
        return uJ.current.useContext(A)
    };
    nR9.useDebugValue = function() {};
    nR9.useDeferredValue = function(A) {
        return uJ.current.useDeferredValue(A)
    };
    nR9.useEffect = function(A, B) {
        return uJ.current.useEffect(A, B)
    };
    nR9.useId = function() {
        return uJ.current.useId()
    };
    nR9.useImperativeHandle = function(A, B, Q) {
        return uJ.current.useImperativeHandle(A, B, Q)
    };
    nR9.useInsertionEffect = function(A, B) {
        return uJ.current.useInsertionEffect(A, B)
    };
    nR9.useLayoutEffect = function(A, B) {
        return uJ.current.useLayoutEffect(A, B)
    };
    nR9.useMemo = function(A, B) {
        return uJ.current.useMemo(A, B)
    };
    nR9.useReducer = function(A, B, Q) {
        return uJ.current.useReducer(A, B, Q)
    };
    nR9.useRef = function(A) {
        return uJ.current.useRef(A)
    };
    nR9.useState = function(A) {
        return uJ.current.useState(A)
    };
    nR9.useSyncExternalStore = function(A, B, Q) {
        return uJ.current.useSyncExternalStore(A, B, Q)
    };
    nR9.useTransition = function() {
        return uJ.current.useTransition()
    };
    nR9.version = "18.3.1"
});