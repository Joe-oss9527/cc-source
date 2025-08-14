var cB1 = E((fs0) => {
    Object.defineProperty(fs0, "__esModule", {
        value: !0
    });
    fs0._getStorageKey = fs0._getUserStorageKey = void 0;
    var vs0 = $p();

    function bs0(A, B, Q) {
        var Z;
        if (Q) return Q(A, B);
        let D = B && B.customIDs ? B.customIDs : {},
            G = [`uid:${(Z=B===null||B===void 0?void 0:B.userID)!==null&&Z!==void 0?Z:""}`, `cids:${Object.keys(D).sort((F,I)=>F.localeCompare(I)).map((F)=>`${F}-${D[F]}`).join(",")}`, `k:${A}`];
        return vs0._DJB2(G.join("|"))
    }
    fs0._getUserStorageKey = bs0;

    function Ly9(A, B, Q) {
        if (B) return bs0(A, B, Q);
        return vs0._DJB2(`k:${A}`)
    }
    fs0._getStorageKey = Ly9
});