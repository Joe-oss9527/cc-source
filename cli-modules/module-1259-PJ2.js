var PJ2 = E((OJ2) => {
    Object.defineProperty(OJ2, "__esModule", {
        value: !0
    });
    OJ2.ruleSet = void 0;
    var NJ2 = "required",
        eW = "fn",
        AJ = "argv",
        or = "ref",
        VJ2 = !0,
        KJ2 = "isSet",
        o81 = "booleanEquals",
        rr = "error",
        vL = "endpoint",
        BP = "tree",
        FZ0 = "PartitionResult",
        IZ0 = "getAttr",
        s81 = "stringEquals",
        CJ2 = {
            [NJ2]: !1,
            type: "String"
        },
        HJ2 = {
            [NJ2]: !0,
            default: !1,
            type: "Boolean"
        },
        zJ2 = {
            [or]: "Endpoint"
        },
        LJ2 = {
            [eW]: o81,
            [AJ]: [{
                [or]: "UseFIPS"
            }, !0]
        },
        MJ2 = {
            [eW]: o81,
            [AJ]: [{
                [or]: "UseDualStack"
            }, !0]
        },
        oG = {},
        r81 = {
            [or]: "Region"
        },
        EJ2 = {
            [eW]: IZ0,
            [AJ]: [{
                [or]: FZ0
            }, "supportsFIPS"]
        },
        RJ2 = {
            [or]: FZ0
        },
        UJ2 = {
            [eW]: o81,
            [AJ]: [!0, {
                [eW]: IZ0,
                [AJ]: [RJ2, "supportsDualStack"]
            }]
        },
        wJ2 = [LJ2],
        $J2 = [MJ2],
        qJ2 = [r81],
        Sy4 = {
            version: "1.0",
            parameters: {
                Region: CJ2,
                UseDualStack: HJ2,
                UseFIPS: HJ2,
                Endpoint: CJ2
            },
            rules: [{
                conditions: [{
                    [eW]: KJ2,
                    [AJ]: [zJ2]
                }],
                rules: [{
                    conditions: wJ2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: rr
                }, {
                    conditions: $J2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: rr
                }, {
                    endpoint: {
                        url: zJ2,
                        properties: oG,
                        headers: oG
                    },
                    type: vL
                }],
                type: BP
            }, {
                conditions: [{
                    [eW]: KJ2,
                    [AJ]: qJ2
                }],
                rules: [{
                    conditions: [{
                        [eW]: "aws.partition",
                        [AJ]: qJ2,
                        assign: FZ0
                    }],
                    rules: [{
                        conditions: [LJ2, MJ2],
                        rules: [{
                            conditions: [{
                                [eW]: o81,
                                [AJ]: [VJ2, EJ2]
                            }, UJ2],
                            rules: [{
                                conditions: [{
                                    [eW]: s81,
                                    [AJ]: [r81, "us-east-1"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-east-1.amazonaws.com",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }, {
                                conditions: [{
                                    [eW]: s81,
                                    [AJ]: [r81, "us-east-2"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-east-2.amazonaws.com",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }, {
                                conditions: [{
                                    [eW]: s81,
                                    [AJ]: [r81, "us-west-1"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-west-1.amazonaws.com",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }, {
                                conditions: [{
                                    [eW]: s81,
                                    [AJ]: [r81, "us-west-2"]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity-fips.us-west-2.amazonaws.com",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }, {
                                endpoint: {
                                    url: "https://cognito-identity-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }],
                            type: BP
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: rr
                        }],
                        type: BP
                    }, {
                        conditions: wJ2,
                        rules: [{
                            conditions: [{
                                [eW]: o81,
                                [AJ]: [EJ2, VJ2]
                            }],
                            rules: [{
                                endpoint: {
                                    url: "https://cognito-identity-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }],
                            type: BP
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: rr
                        }],
                        type: BP
                    }, {
                        conditions: $J2,
                        rules: [{
                            conditions: [UJ2],
                            rules: [{
                                conditions: [{
                                    [eW]: s81,
                                    [AJ]: ["aws", {
                                        [eW]: IZ0,
                                        [AJ]: [RJ2, "name"]
                                    }]
                                }],
                                endpoint: {
                                    url: "https://cognito-identity.{Region}.amazonaws.com",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }, {
                                endpoint: {
                                    url: "https://cognito-identity.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: oG,
                                    headers: oG
                                },
                                type: vL
                            }],
                            type: BP
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: rr
                        }],
                        type: BP
                    }, {
                        endpoint: {
                            url: "https://cognito-identity.{Region}.{PartitionResult#dnsSuffix}",
                            properties: oG,
                            headers: oG
                        },
                        type: vL
                    }],
                    type: BP
                }],
                type: BP
            }, {
                error: "Invalid Configuration: Missing Region",
                type: rr
            }]
        };
    OJ2.ruleSet = Sy4
});