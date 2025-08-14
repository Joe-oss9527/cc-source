var LvA = E((qvA) => {
    Object.defineProperty(qvA, "__esModule", {
        value: !0
    });
    qvA.TestTools = qvA.Immediate = void 0;
    var AmQ = 1,
        e20, ew1 = {};

    function $vA(A) {
        if (A in ew1) return delete ew1[A], !0;
        return !1
    }
    qvA.Immediate = {
        setImmediate: function(A) {
            var B = AmQ++;
            if (ew1[B] = !0, !e20) e20 = Promise.resolve();
            return e20.then(function() {
                return $vA(B) && A()
            }), B
        },
        clearImmediate: function(A) {
            $vA(A)
        }
    };
    qvA.TestTools = {
        pending: function() {
            return Object.keys(ew1).length
        }
    }
});