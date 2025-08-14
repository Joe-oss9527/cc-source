var qSB = E((F01, Rb1) => {
    var ESB = mN0(),
        USB = dN0(),
        wSB = zSB();

    function $SB(A, B) {
        var Q = new wSB(B);
        return Q.process(A)
    }
    F01 = Rb1.exports = $SB;
    F01.filterXSS = $SB;
    F01.FilterXSS = wSB;
    (function() {
        for (var A in ESB) F01[A] = ESB[A];
        for (var B in USB) F01[B] = USB[B]
    })();
    if (typeof window !== "undefined") window.filterXSS = Rb1.exports;

    function AY8() {
        return typeof self !== "undefined" && typeof DedicatedWorkerGlobalScope !== "undefined" && self instanceof DedicatedWorkerGlobalScope
    }
    if (AY8()) self.filterXSS = Rb1.exports
});
var _SB = {};
vj(_SB, {
    sharp: () => kSB,
    default: () => EY8
});
import {
    createRequire as HY8
} from "module";

function kSB(A) {
    let B = null,
        Q = [];
    async function Z() {
        if (!B) B = (async () => {
            let {
                processImage: G
            } = zY8("./image-processor.node"), F = await G(A);
            for (let I of Q) I(F);
            return F
        })();
        return B
    }
    let D = {
        async metadata() {
            return (await Z()).metadata()
        },
        resize(G, F, I) {
            return Q.push((Y) => {
                Y.resize(G, F, I)
            }), D
        },
        jpeg(G) {
            return Q.push((F) => {
                F.jpeg(G?.quality)
            }), D
        },
        png(G) {
            return Q.push((F) => {
                F.png(G)
            }), D
        },
        webp(G) {
            return Q.push((F) => {
                F.webp(G?.quality)
            }), D
        },
        async toBuffer() {
            return (await Z()).toBuffer()
        }
    };
    return D
}
var zY8, EY8;
var xSB = G21(() => {
    zY8 = HY8(import.meta.url);
    EY8 = kSB
});