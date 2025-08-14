var Q92 = E((A92) => {
    Object.defineProperty(A92, "__esModule", {
        value: !0
    });
    A92.ruleSet = void 0;
    var rB2 = "required",
        mz = "fn",
        dz = "argv",
        ts = "ref",
        uB2 = !0,
        mB2 = "isSet",
        C81 = "booleanEquals",
        rs = "error",
        os = "endpoint",
        PT = "tree",
        a60 = "PartitionResult",
        s60 = "getAttr",
        dB2 = {
            [rB2]: !1,
            type: "String"
        },
        cB2 = {
            [rB2]: !0,
            default: !1,
            type: "Boolean"
        },
        lB2 = {
            [ts]: "Endpoint"
        },
        oB2 = {
            [mz]: C81,
            [dz]: [{
                [ts]: "UseFIPS"
            }, !0]
        },
        tB2 = {
            [mz]: C81,
            [dz]: [{
                [ts]: "UseDualStack"
            }, !0]
        },
        uz = {},
        pB2 = {
            [mz]: s60,
            [dz]: [{
                [ts]: a60
            }, "supportsFIPS"]
        },
        eB2 = {
            [ts]: a60
        },
        iB2 = {
            [mz]: C81,
            [dz]: [!0, {
                [mz]: s60,
                [dz]: [eB2, "supportsDualStack"]
            }]
        },
        nB2 = [oB2],
        aB2 = [tB2],
        sB2 = [{
            [ts]: "Region"
        }],
        IV4 = {
            version: "1.0",
            parameters: {
                Region: dB2,
                UseDualStack: cB2,
                UseFIPS: cB2,
                Endpoint: dB2
            },
            rules: [{
                conditions: [{
                    [mz]: mB2,
                    [dz]: [lB2]
                }],
                rules: [{
                    conditions: nB2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: rs
                }, {
                    conditions: aB2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: rs
                }, {
                    endpoint: {
                        url: lB2,
                        properties: uz,
                        headers: uz
                    },
                    type: os
                }],
                type: PT
            }, {
                conditions: [{
                    [mz]: mB2,
                    [dz]: sB2
                }],
                rules: [{
                    conditions: [{
                        [mz]: "aws.partition",
                        [dz]: sB2,
                        assign: a60
                    }],
                    rules: [{
                        conditions: [oB2, tB2],
                        rules: [{
                            conditions: [{
                                [mz]: C81,
                                [dz]: [uB2, pB2]
                            }, iB2],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: uz,
                                    headers: uz
                                },
                                type: os
                            }],
                            type: PT
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: rs
                        }],
                        type: PT
                    }, {
                        conditions: nB2,
                        rules: [{
                            conditions: [{
                                [mz]: C81,
                                [dz]: [pB2, uB2]
                            }],
                            rules: [{
                                conditions: [{
                                    [mz]: "stringEquals",
                                    [dz]: [{
                                        [mz]: s60,
                                        [dz]: [eB2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: uz,
                                    headers: uz
                                },
                                type: os
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: uz,
                                    headers: uz
                                },
                                type: os
                            }],
                            type: PT
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: rs
                        }],
                        type: PT
                    }, {
                        conditions: aB2,
                        rules: [{
                            conditions: [iB2],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: uz,
                                    headers: uz
                                },
                                type: os
                            }],
                            type: PT
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: rs
                        }],
                        type: PT
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: uz,
                            headers: uz
                        },
                        type: os
                    }],
                    type: PT
                }],
                type: PT
            }, {
                error: "Invalid Configuration: Missing Region",
                type: rs
            }]
        };
    A92.ruleSet = IV4
});