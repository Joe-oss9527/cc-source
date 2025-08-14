var HZA = E((KZA) => {
    Object.defineProperty(KZA, "__esModule", {
        value: !0
    });
    KZA.ruleSet = void 0;
    var WZA = "required",
        Fz = "fn",
        Iz = "argv",
        Fi = "ref",
        e7A = !0,
        AZA = "isSet",
        v91 = "booleanEquals",
        Di = "error",
        Gi = "endpoint",
        vO = "tree",
        ss1 = "PartitionResult",
        rs1 = "getAttr",
        BZA = {
            [WZA]: !1,
            type: "String"
        },
        QZA = {
            [WZA]: !0,
            default: !1,
            type: "Boolean"
        },
        ZZA = {
            [Fi]: "Endpoint"
        },
        JZA = {
            [Fz]: v91,
            [Iz]: [{
                [Fi]: "UseFIPS"
            }, !0]
        },
        XZA = {
            [Fz]: v91,
            [Iz]: [{
                [Fi]: "UseDualStack"
            }, !0]
        },
        Gz = {},
        DZA = {
            [Fz]: rs1,
            [Iz]: [{
                [Fi]: ss1
            }, "supportsFIPS"]
        },
        VZA = {
            [Fi]: ss1
        },
        GZA = {
            [Fz]: v91,
            [Iz]: [!0, {
                [Fz]: rs1,
                [Iz]: [VZA, "supportsDualStack"]
            }]
        },
        FZA = [JZA],
        IZA = [XZA],
        YZA = [{
            [Fi]: "Region"
        }],
        LBQ = {
            version: "1.0",
            parameters: {
                Region: BZA,
                UseDualStack: QZA,
                UseFIPS: QZA,
                Endpoint: BZA
            },
            rules: [{
                conditions: [{
                    [Fz]: AZA,
                    [Iz]: [ZZA]
                }],
                rules: [{
                    conditions: FZA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: Di
                }, {
                    conditions: IZA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: Di
                }, {
                    endpoint: {
                        url: ZZA,
                        properties: Gz,
                        headers: Gz
                    },
                    type: Gi
                }],
                type: vO
            }, {
                conditions: [{
                    [Fz]: AZA,
                    [Iz]: YZA
                }],
                rules: [{
                    conditions: [{
                        [Fz]: "aws.partition",
                        [Iz]: YZA,
                        assign: ss1
                    }],
                    rules: [{
                        conditions: [JZA, XZA],
                        rules: [{
                            conditions: [{
                                [Fz]: v91,
                                [Iz]: [e7A, DZA]
                            }, GZA],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }],
                            type: vO
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: Di
                        }],
                        type: vO
                    }, {
                        conditions: FZA,
                        rules: [{
                            conditions: [{
                                [Fz]: v91,
                                [Iz]: [DZA, e7A]
                            }],
                            rules: [{
                                conditions: [{
                                    [Fz]: "stringEquals",
                                    [Iz]: [{
                                        [Fz]: rs1,
                                        [Iz]: [VZA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://oidc.{Region}.amazonaws.com",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }, {
                                endpoint: {
                                    url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }],
                            type: vO
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: Di
                        }],
                        type: vO
                    }, {
                        conditions: IZA,
                        rules: [{
                            conditions: [GZA],
                            rules: [{
                                endpoint: {
                                    url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Gz,
                                    headers: Gz
                                },
                                type: Gi
                            }],
                            type: vO
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: Di
                        }],
                        type: vO
                    }, {
                        endpoint: {
                            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
                            properties: Gz,
                            headers: Gz
                        },
                        type: Gi
                    }],
                    type: vO
                }],
                type: vO
            }, {
                error: "Invalid Configuration: Missing Region",
                type: Di
            }]
        };
    KZA.ruleSet = LBQ
});