var lH = E((V_0) => {
    Object.defineProperty(V_0, "__esModule", {
        value: !0
    });
    var W_0 = Object.prototype.toString;

    function seB(A) {
        switch (W_0.call(A)) {
            case "[object Error]":
            case "[object Exception]":
            case "[object DOMException]":
                return !0;
            default:
                return aW1(A, Error)
        }
    }

    function $l(A, B) {
        return W_0.call(A) === `[object ${B}]`
    }

    function reB(A) {
        return $l(A, "ErrorEvent")
    }

    function oeB(A) {
        return $l(A, "DOMError")
    }

    function teB(A) {
        return $l(A, "DOMException")
    }

    function eeB(A) {
        return $l(A, "String")
    }

    function J_0(A) {
        return typeof A === "object" && A !== null && "__sentry_template_string__" in A && "__sentry_template_values__" in A
    }

    function A19(A) {
        return A === null || J_0(A) || typeof A !== "object" && typeof A !== "function"
    }

    function X_0(A) {
        return $l(A, "Object")
    }

    function B19(A) {
        return typeof Event !== "undefined" && aW1(A, Event)
    }

    function Q19(A) {
        return typeof Element !== "undefined" && aW1(A, Element)
    }

    function Z19(A) {
        return $l(A, "RegExp")
    }

    function D19(A) {
        return Boolean(A && A.then && typeof A.then === "function")
    }

    function G19(A) {
        return X_0(A) && "nativeEvent" in A && "preventDefault" in A && "stopPropagation" in A
    }

    function F19(A) {
        return typeof A === "number" && A !== A
    }

    function aW1(A, B) {
        try {
            return A instanceof B
        } catch (Q) {
            return !1
        }
    }

    function I19(A) {
        return !!(typeof A === "object" && A !== null && (A.__isVue || A._isVue))
    }
    V_0.isDOMError = oeB;
    V_0.isDOMException = teB;
    V_0.isElement = Q19;
    V_0.isError = seB;
    V_0.isErrorEvent = reB;
    V_0.isEvent = B19;
    V_0.isInstanceOf = aW1;
    V_0.isNaN = F19;
    V_0.isParameterizedString = J_0;
    V_0.isPlainObject = X_0;
    V_0.isPrimitive = A19;
    V_0.isRegExp = Z19;
    V_0.isString = eeB;
    V_0.isSyntheticEvent = G19;
    V_0.isThenable = D19;
    V_0.isVueViewModel = I19
});