var q90 = E((gmA) => {
    Object.defineProperty(gmA, "__esModule", {
        value: !0
    });
    gmA.publish = void 0;
    var arQ = SY(),
        srQ = I61(),
        rrQ = F61();

    function orQ(A) {
        return A ? function(B) {
            return rrQ.connect(A)(B)
        } : function(B) {
            return srQ.multicast(new arQ.Subject)(B)
        }
    }
    gmA.publish = orQ
});