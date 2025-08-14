var KyA = E((Q65, VyA) => {
    var {
        parseSetCookie: $xQ
    } = JyA(), {
        stringify: qxQ
    } = oA0(), {
        webidl: k6
    } = LY(), {
        Headers: Aw1
    } = eh();

    function NxQ(A) {
        k6.argumentLengthCheck(arguments, 1, "getCookies"), k6.brandCheck(A, Aw1, {
            strict: !1
        });
        let B = A.get("cookie"),
            Q = {};
        if (!B) return Q;
        for (let Z of B.split(";")) {
            let [D, ...G] = Z.split("=");
            Q[D.trim()] = G.join("=")
        }
        return Q
    }

    function LxQ(A, B, Q) {
        k6.brandCheck(A, Aw1, {
            strict: !1
        });
        let Z = "deleteCookie";
        k6.argumentLengthCheck(arguments, 2, Z), B = k6.converters.DOMString(B, Z, "name"), Q = k6.converters.DeleteCookieAttributes(Q), XyA(A, {
            name: B,
            value: "",
            expires: new Date(0),
            ...Q
        })
    }

    function MxQ(A) {
        k6.argumentLengthCheck(arguments, 1, "getSetCookies"), k6.brandCheck(A, Aw1, {
            strict: !1
        });
        let B = A.getSetCookie();
        if (!B) return [];
        return B.map((Q) => $xQ(Q))
    }

    function XyA(A, B) {
        k6.argumentLengthCheck(arguments, 2, "setCookie"), k6.brandCheck(A, Aw1, {
            strict: !1
        }), B = k6.converters.Cookie(B);
        let Q = qxQ(B);
        if (Q) A.append("Set-Cookie", Q)
    }
    k6.converters.DeleteCookieAttributes = k6.dictionaryConverter([{
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "path",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "domain",
        defaultValue: () => null
    }]);
    k6.converters.Cookie = k6.dictionaryConverter([{
        converter: k6.converters.DOMString,
        key: "name"
    }, {
        converter: k6.converters.DOMString,
        key: "value"
    }, {
        converter: k6.nullableConverter((A) => {
            if (typeof A === "number") return k6.converters["unsigned long long"](A);
            return new Date(A)
        }),
        key: "expires",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters["long long"]),
        key: "maxAge",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "domain",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.DOMString),
        key: "path",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.boolean),
        key: "secure",
        defaultValue: () => null
    }, {
        converter: k6.nullableConverter(k6.converters.boolean),
        key: "httpOnly",
        defaultValue: () => null
    }, {
        converter: k6.converters.USVString,
        key: "sameSite",
        allowedValues: ["Strict", "Lax", "None"]
    }, {
        converter: k6.sequenceConverter(k6.converters.DOMString),
        key: "unparsed",
        defaultValue: () => new Array(0)
    }]);
    VyA.exports = {
        getCookies: NxQ,
        deleteCookie: LxQ,
        getSetCookies: MxQ,
        setCookie: XyA
    }
});