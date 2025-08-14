var qE2 = E((wE2) => {
    Object.defineProperty(wE2, "__esModule", {
        value: !0
    });
    wE2.ruleSet = void 0;
    var HE2 = "required",
        GE = "fn",
        FE = "argv",
        Co = "ref",
        GE2 = !0,
        FE2 = "isSet",
        I51 = "booleanEquals",
        Vo = "error",
        Ko = "endpoint",
        FP = "tree",
        sD0 = "PartitionResult",
        rD0 = "getAttr",
        IE2 = {
            [HE2]: !1,
            type: "String"
        },
        YE2 = {
            [HE2]: !0,
            default: !1,
            type: "Boolean"
        },
        WE2 = {
            [Co]: "Endpoint"
        },
        zE2 = {
            [GE]: I51,
            [FE]: [{
                [Co]: "UseFIPS"
            }, !0]
        },
        EE2 = {
            [GE]: I51,
            [FE]: [{
                [Co]: "UseDualStack"
            }, !0]
        },
        DE = {},
        JE2 = {
            [GE]: rD0,
            [FE]: [{
                [Co]: sD0
            }, "supportsFIPS"]
        },
        UE2 = {
            [Co]: sD0
        },
        XE2 = {
            [GE]: I51,
            [FE]: [!0, {
                [GE]: rD0,
                [FE]: [UE2, "supportsDualStack"]
            }]
        },
        VE2 = [zE2],
        KE2 = [EE2],
        CE2 = [{
            [Co]: "Region"
        }],
        Jm4 = {
            version: "1.0",
            parameters: {
                Region: IE2,
                UseDualStack: YE2,
                UseFIPS: YE2,
                Endpoint: IE2
            },
            rules: [{
                conditions: [{
                    [GE]: FE2,
                    [FE]: [WE2]
                }],
                rules: [{
                    conditions: VE2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Vo
                }, {
                    conditions: KE2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: Vo
                }, {
                    endpoint: {
                        url: WE2,
                        properties: DE,
                        headers: DE
                    },
                    type: Ko
                }],
                type: FP
            }, {
                conditions: [{
                    [GE]: FE2,
                    [FE]: CE2
                }],
                rules: [{
                    conditions: [{
                        [GE]: "aws.partition",
                        [FE]: CE2,
                        assign: sD0
                    }],
                    rules: [{
                        conditions: [zE2, EE2],
                        rules: [{
                            conditions: [{
                                [GE]: I51,
                                [FE]: [GE2, JE2]
                            }, XE2],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: DE,
                                    headers: DE
                                },
                                type: Ko
                            }],
                            type: FP
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: Vo
                        }],
                        type: FP
                    }, {
                        conditions: VE2,
                        rules: [{
                            conditions: [{
                                [GE]: I51,
                                [FE]: [JE2, GE2]
                            }],
                            rules: [{
                                conditions: [{
                                    [GE]: "stringEquals",
                                    [FE]: [{
                                        [GE]: rD0,
                                        [FE]: [UE2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: DE,
                                    headers: DE
                                },
                                type: Ko
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: DE,
                                    headers: DE
                                },
                                type: Ko
                            }],
                            type: FP
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: Vo
                        }],
                        type: FP
                    }, {
                        conditions: KE2,
                        rules: [{
                            conditions: [XE2],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: DE,
                                    headers: DE
                                },
                                type: Ko
                            }],
                            type: FP
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: Vo
                        }],
                        type: FP
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: DE,
                            headers: DE
                        },
                        type: Ko
                    }],
                    type: FP
                }],
                type: FP
            }, {
                error: "Invalid Configuration: Missing Region",
                type: Vo
            }]
        };
    wE2.ruleSet = Jm4
});