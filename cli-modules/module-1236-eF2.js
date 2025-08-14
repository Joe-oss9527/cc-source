var eF2 = E((oF2) => {
    Object.defineProperty(oF2, "__esModule", {
        value: !0
    });
    oF2.ruleSet = void 0;
    var nF2 = "required",
        AE = "fn",
        BE = "argv",
        hr = "ref",
        fF2 = !0,
        hF2 = "isSet",
        u81 = "booleanEquals",
        br = "error",
        fr = "endpoint",
        rT = "tree",
        B70 = "PartitionResult",
        Q70 = "getAttr",
        gF2 = {
            [nF2]: !1,
            type: "String"
        },
        uF2 = {
            [nF2]: !0,
            default: !1,
            type: "Boolean"
        },
        mF2 = {
            [hr]: "Endpoint"
        },
        aF2 = {
            [AE]: u81,
            [BE]: [{
                [hr]: "UseFIPS"
            }, !0]
        },
        sF2 = {
            [AE]: u81,
            [BE]: [{
                [hr]: "UseDualStack"
            }, !0]
        },
        ez = {},
        dF2 = {
            [AE]: Q70,
            [BE]: [{
                [hr]: B70
            }, "supportsFIPS"]
        },
        rF2 = {
            [hr]: B70
        },
        cF2 = {
            [AE]: u81,
            [BE]: [!0, {
                [AE]: Q70,
                [BE]: [rF2, "supportsDualStack"]
            }]
        },
        lF2 = [aF2],
        pF2 = [sF2],
        iF2 = [{
            [hr]: "Region"
        }],
        BT4 = {
            version: "1.0",
            parameters: {
                Region: gF2,
                UseDualStack: uF2,
                UseFIPS: uF2,
                Endpoint: gF2
            },
            rules: [{
                conditions: [{
                    [AE]: hF2,
                    [BE]: [mF2]
                }],
                rules: [{
                    conditions: lF2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: br
                }, {
                    conditions: pF2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: br
                }, {
                    endpoint: {
                        url: mF2,
                        properties: ez,
                        headers: ez
                    },
                    type: fr
                }],
                type: rT
            }, {
                conditions: [{
                    [AE]: hF2,
                    [BE]: iF2
                }],
                rules: [{
                    conditions: [{
                        [AE]: "aws.partition",
                        [BE]: iF2,
                        assign: B70
                    }],
                    rules: [{
                        conditions: [aF2, sF2],
                        rules: [{
                            conditions: [{
                                [AE]: u81,
                                [BE]: [fF2, dF2]
                            }, cF2],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: ez,
                                    headers: ez
                                },
                                type: fr
                            }],
                            type: rT
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: br
                        }],
                        type: rT
                    }, {
                        conditions: lF2,
                        rules: [{
                            conditions: [{
                                [AE]: u81,
                                [BE]: [dF2, fF2]
                            }],
                            rules: [{
                                conditions: [{
                                    [AE]: "stringEquals",
                                    [BE]: [{
                                        [AE]: Q70,
                                        [BE]: [rF2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://oidc.{Region}.amazonaws.com",
                                    properties: ez,
                                    headers: ez
                                },
                                type: fr
                            }, {
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: ez,
                                    headers: ez
                                },
                                type: fr
                            }],
                            type: rT
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: br
                        }],
                        type: rT
                    }, {
                        conditions: pF2,
                        rules: [{
                            conditions: [cF2],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: ez,
                                    headers: ez
                                },
                                type: fr
                            }],
                            type: rT
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: br
                        }],
                        type: rT
                    }, {
                        endpoint: {
                            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
                            properties: ez,
                            headers: ez
                        },
                        type: fr
                    }],
                    type: rT
                }],
                type: rT
            }, {
                error: "Invalid Configuration: Missing Region",
                type: br
            }]
        };
    oF2.ruleSet = BT4
});