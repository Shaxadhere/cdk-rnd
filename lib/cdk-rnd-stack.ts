import * as cdk from "aws-cdk-lib/core";
import { Construct } from "constructs";
import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { join } from "path";
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class CdkRndStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const handler = new Function(this, "Hello-lambda", {
      runtime: Runtime.NODEJS_18_X,
      memorySize: 512,
      handler: "app.handler",
      code: Code.fromAsset(join(__dirname, "../lambdas")),
    });
  }
}
