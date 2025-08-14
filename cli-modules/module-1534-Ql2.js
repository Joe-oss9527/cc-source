var Ql2 = E((Al2) => {
    Object.defineProperty(Al2, "__esModule", {
        value: !0
    });
    Al2.View = void 0;
    var _F6 = vT1(),
        oc2 = xT1(),
        xF6 = ic2(),
        vF6 = rc2(),
        tc2 = L31();

    function bF6(A) {
        return A.instrumentName == null && A.instrumentType == null && A.instrumentUnit == null && A.meterName == null && A.meterVersion == null && A.meterSchemaUrl == null
    }

    function fF6(A) {
        if (bF6(A)) throw new Error("Cannot create view with no selector arguments supplied");
        if (A.name != null && (A?.instrumentName == null || _F6.PatternPredicate.hasWildcard(A.instrumentName))) throw new Error("Views with a specified name must be declared with an instrument selector that selects at most one instrument per meter.")
    }
    class ec2 {
        name;
        description;
        aggregation;
        attributesProcessor;
        instrumentSelector;
        meterSelector;
        aggregationCardinalityLimit;
        constructor(A) {
            if (fF6(A), A.attributesProcessors != null) this.attributesProcessor = oc2.createMultiAttributesProcessor(A.attributesProcessors);
            else this.attributesProcessor = oc2.createNoopAttributesProcessor();
            this.name = A.name, this.description = A.description, this.aggregation = tc2.toAggregation(A.aggregation ?? {
                type: tc2.AggregationType.DEFAULT
            }), this.instrumentSelector = new xF6.InstrumentSelector({
                name: A.instrumentName,
                type: A.instrumentType,
                unit: A.instrumentUnit
            }), this.meterSelector = new vF6.MeterSelector({
                name: A.meterName,
                version: A.meterVersion,
                schemaUrl: A.meterSchemaUrl
            }), this.aggregationCardinalityLimit = A.aggregationCardinalityLimit
        }
    }
    Al2.View = ec2
});