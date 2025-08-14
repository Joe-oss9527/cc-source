var rd2 = E((ad2) => {
    Object.defineProperty(ad2, "__esModule", {
        value: !0
    });
    ad2.getConflictResolutionRecipe = ad2.getDescriptionResolutionRecipe = ad2.getTypeConflictResolutionRecipe = ad2.getUnitConflictResolutionRecipe = ad2.getValueTypeConflictResolutionRecipe = ad2.getIncompatibilityDetails = void 0;

    function sG6(A, B) {
        let Q = "";
        if (A.unit !== B.unit) Q += `	- Unit '${A.unit}' does not match '${B.unit}'
`;
        if (A.type !== B.type) Q += `	- Type '${A.type}' does not match '${B.type}'
`;
        if (A.valueType !== B.valueType) Q += `	- Value Type '${A.valueType}' does not match '${B.valueType}'
`;
        if (A.description !== B.description) Q += `	- Description '${A.description}' does not match '${B.description}'
`;
        return Q
    }
    ad2.getIncompatibilityDetails = sG6;

    function ld2(A, B) {
        return `	- use valueType '${A.valueType}' on instrument creation or use an instrument name other than '${B.name}'`
    }
    ad2.getValueTypeConflictResolutionRecipe = ld2;

    function pd2(A, B) {
        return `	- use unit '${A.unit}' on instrument creation or use an instrument name other than '${B.name}'`
    }
    ad2.getUnitConflictResolutionRecipe = pd2;

    function id2(A, B) {
        let Q = {
                name: B.name,
                type: B.type,
                unit: B.unit
            },
            Z = JSON.stringify(Q);
        return `	- create a new view with a name other than '${A.name}' and InstrumentSelector '${Z}'`
    }
    ad2.getTypeConflictResolutionRecipe = id2;

    function nd2(A, B) {
        let Q = {
                name: B.name,
                type: B.type,
                unit: B.unit
            },
            Z = JSON.stringify(Q);
        return `	- create a new view with a name other than '${A.name}' and InstrumentSelector '${Z}'
    	- OR - create a new view with the name ${A.name} and description '${A.description}' and InstrumentSelector ${Z}
    	- OR - create a new view with the name ${B.name} and description '${A.description}' and InstrumentSelector ${Z}`
    }
    ad2.getDescriptionResolutionRecipe = nd2;

    function rG6(A, B) {
        if (A.valueType !== B.valueType) return ld2(A, B);
        if (A.unit !== B.unit) return pd2(A, B);
        if (A.type !== B.type) return id2(A, B);
        if (A.description !== B.description) return nd2(A, B);
        return ""
    }
    ad2.getConflictResolutionRecipe = rG6
});