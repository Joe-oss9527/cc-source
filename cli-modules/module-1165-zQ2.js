var zQ2 = E((CQ2) => {
    Object.defineProperty(CQ2, "__esModule", {
        value: !0
    });
    CQ2.ruleSet = void 0;
    var JQ2 = "required",
        lz = "fn",
        pz = "argv",
        Qr = "ref",
        AQ2 = !0,
        BQ2 = "isSet",
        U81 = "booleanEquals",
        Ar = "error",
        Br = "endpoint",
        jT = "tree",
        Q80 = "PartitionResult",
        Z80 = "getAttr",
        QQ2 = {
            [JQ2]: !1,
            type: "String"
        },
        ZQ2 = {
            [JQ2]: !0,
            default: !1,
            type: "Boolean"
        },
        DQ2 = {
            [Qr]: "Endpoint"
        },
        XQ2 = {
            [lz]: U81,
            [pz]: [{
                [Qr]: "UseFIPS"
            }, !0]
        },
        VQ2 = {
            [lz]: U81,
            [pz]: [{
                [Qr]: "UseDualStack"
            }, !0]
        },
        cz = {},
        GQ2 = {
            [lz]: Z80,
            [pz]: [{
                [Qr]: Q80
            }, "supportsFIPS"]
        },
        KQ2 = {
            [Qr]: Q80
        },
        FQ2 = {
            [lz]: U81,
            [pz]: [!0, {
                [lz]: Z80,
                [pz]: [KQ2, "supportsDualStack"]
            }]
        },
        IQ2 = [XQ2],
        YQ2 = [VQ2],
        WQ2 = [{
            [Qr]: "Region"
        }],
        PK4 = {
            version: "1.0",
            parameters: {
                Region: QQ2,
                UseDualStack: ZQ2,
                UseFIPS: ZQ2,
                Endpoint: QQ2
            },
            rules: [{
                conditions: [{
                    [lz]: BQ2,
                    [pz]: [DQ2]
                }],
                rules: [{
                    conditions: IQ2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Ar
                }, {
                    conditions: YQ2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: Ar
                }, {
                    endpoint: {
                        url: DQ2,
                        properties: cz,
                        headers: cz
                    },
                    type: Br
                }],
                type: jT
            }, {
                conditions: [{
                    [lz]: BQ2,
                    [pz]: WQ2
                }],
                rules: [{
                    conditions: [{
                        [lz]: "aws.partition",
                        [pz]: WQ2,
                        assign: Q80
                    }],
                    rules: [{
                        conditions: [XQ2, VQ2],
                        rules: [{
                            conditions: [{
                                [lz]: U81,
                                [pz]: [AQ2, GQ2]
                            }, FQ2],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: cz,
                                    headers: cz
                                },
                                type: Br
                            }],
                            type: jT
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: Ar
                        }],
                        type: jT
                    }, {
                        conditions: IQ2,
                        rules: [{
                            conditions: [{
                                [lz]: U81,
                                [pz]: [GQ2, AQ2]
                            }],
                            rules: [{
                                conditions: [{
                                    [lz]: "stringEquals",
                                    [pz]: [{
                                        [lz]: Z80,
                                        [pz]: [KQ2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://oidc.{Region}.amazonaws.com",
                                    properties: cz,
                                    headers: cz
                                },
                                type: Br
                            }, {
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: cz,
                                    headers: cz
                                },
                                type: Br
                            }],
                            type: jT
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: Ar
                        }],
                        type: jT
                    }, {
                        conditions: YQ2,
                        rules: [{
                            conditions: [FQ2],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: cz,
                                    headers: cz
                                },
                                type: Br
                            }],
                            type: jT
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: Ar
                        }],
                        type: jT
                    }, {
                        endpoint: {
                            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
                            properties: cz,
                            headers: cz
                        },
                        type: Br
                    }],
                    type: jT
                }],
                type: jT
            }, {
                error: "Invalid Configuration: Missing Region",
                type: Ar
            }]
        };
    CQ2.ruleSet = PK4
});