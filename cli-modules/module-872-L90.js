var L90 = E((cmA) => {
    Object.defineProperty(cmA, "__esModule", {
        value: !0
    });
    cmA.publishLast = void 0;
    var BoQ = tw1(),
        QoQ = A61();

    function ZoQ() {
        return function(A) {
            var B = new BoQ.AsyncSubject;
            return new QoQ.ConnectableObservable(A, function() {
                return B
            })
        }
    }
    cmA.publishLast = ZoQ
});