var LE = E((ma2) => {
    Object.defineProperty(ma2, "__esModule", {
        value: !0
    });
    ma2.EndpointMap = void 0;
    ma2.isTcpSubchannelAddress = p31;
    ma2.subchannelAddressEqual = VP1;
    ma2.subchannelAddressToString = ha2;
    ma2.stringToSubchannelAddress = SV6;
    ma2.endpointEqual = jV6;
    ma2.endpointToString = yV6;
    ma2.endpointHasAddress = ga2;
    var fa2 = W1("net");

    function p31(A) {
        return "port" in A
    }

    function VP1(A, B) {
        if (!A && !B) return !0;
        if (!A || !B) return !1;
        if (p31(A)) return p31(B) && A.host === B.host && A.port === B.port;
        else return !p31(B) && A.path === B.path
    }

    function ha2(A) {
        if (p31(A))
            if (fa2.isIPv6(A.host)) return "[" + A.host + "]:" + A.port;
            else return A.host + ":" + A.port;
        else return A.path
    }
    var PV6 = 443;

    function SV6(A, B) {
        if (fa2.isIP(A)) return {
            host: A,
            port: B !== null && B !== void 0 ? B : PV6
        };
        else return {
            path: A
        }
    }

    function jV6(A, B) {
        if (A.addresses.length !== B.addresses.length) return !1;
        for (let Q = 0; Q < A.addresses.length; Q++)
            if (!VP1(A.addresses[Q], B.addresses[Q])) return !1;
        return !0
    }

    function yV6(A) {
        return "[" + A.addresses.map(ha2).join(", ") + "]"
    }

    function ga2(A, B) {
        for (let Q of A.addresses)
            if (VP1(Q, B)) return !0;
        return !1
    }

    function l31(A, B) {
        if (A.addresses.length !== B.addresses.length) return !1;
        for (let Q of A.addresses) {
            let Z = !1;
            for (let D of B.addresses)
                if (VP1(Q, D)) {
                    Z = !0;
                    break
                } if (!Z) return !1
        }
        return !0
    }
    class ua2 {
        constructor() {
            this.map = new Set
        }
        get size() {
            return this.map.size
        }
        getForSubchannelAddress(A) {
            for (let B of this.map)
                if (ga2(B.key, A)) return B.value;
            return
        }
        deleteMissing(A) {
            let B = [];
            for (let Q of this.map) {
                let Z = !1;
                for (let D of A)
                    if (l31(D, Q.key)) Z = !0;
                if (!Z) B.push(Q.value), this.map.delete(Q)
            }
            return B
        }
        get(A) {
            for (let B of this.map)
                if (l31(A, B.key)) return B.value;
            return
        }
        set(A, B) {
            for (let Q of this.map)
                if (l31(A, Q.key)) {
                    Q.value = B;
                    return
                } this.map.add({
                key: A,
                value: B
            })
        }
        delete(A) {
            for (let B of this.map)
                if (l31(A, B.key)) {
                    this.map.delete(B);
                    return
                }
        }
        has(A) {
            for (let B of this.map)
                if (l31(A, B.key)) return !0;
            return !1
        }
        clear() {
            this.map.clear()
        }* keys() {
            for (let A of this.map) yield A.key
        }* values() {
            for (let A of this.map) yield A.value
        }* entries() {
            for (let A of this.map) yield [A.key, A.value]
        }
    }
    ma2.EndpointMap = ua2
});