import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { Function } from 'aws-cdk-lib/aws-lambda';
import join from 'path';

export class TsHelloCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const handler = new Function(this, 'HelloLambda', {
      runtime: cdk.aws_lambda.Runtime.NODEJS_22_X,
      memorySize: 512,
      handler: 'app.handler',
      code: cdk.aws_lambda.Code.fromAsset(join.join(__dirname, '../lambdas'))
    })

  }
}
