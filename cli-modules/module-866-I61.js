var I61 = E((kmA) => {
    Object.defineProperty(kmA, "__esModule", {
        value: !0
    });
    kmA.multicast = void 0;
    var brQ = A61(),
        ymA = l5(),
        frQ = F61();

    function hrQ(A, B) {
        var Q = ymA.isFunction(A) ? A : function() {
            return A
        };
        if (ymA.isFunction(B)) return frQ.connect(B, {
            connector: Q
        });
        return function(Z) {
            return new brQ.ConnectableObservable(Z, Q)
        }
    }
    kmA.multicast = hrQ
});