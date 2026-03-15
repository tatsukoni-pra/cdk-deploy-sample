import * as path from 'path'
import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
import * as lambda from 'aws-cdk-lib/aws-lambda'
import * as lambdaEventSources from 'aws-cdk-lib/aws-lambda-event-sources'
import * as logs from 'aws-cdk-lib/aws-logs'
import * as sqs from 'aws-cdk-lib/aws-sqs'

export class SampleStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props)

    // ---- SQS ----
    const queue = new sqs.Queue(this, 'SampleQueue', {
      queueName: 'cdk-sample-konishi-sqs',
      visibilityTimeout: cdk.Duration.seconds(60),
      retentionPeriod: cdk.Duration.days(4),
    })

    // ---- Lambda ----
    const functionName = 'cdkSampleKonishiFunction'
    const logGroup = new logs.LogGroup(this, 'SampleLogGroup', {
      logGroupName: `/aws/lambda/${functionName}`,
      retention: logs.RetentionDays.ONE_WEEK,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    })

    const fn = new lambda.Function(this, 'SampleFunction', {
      functionName: functionName,
      runtime: lambda.Runtime.PYTHON_3_13,
      architecture: lambda.Architecture.ARM_64,
      handler: 'lambda_function.lambda_handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../lambda')),
      memorySize: 128,
      timeout: cdk.Duration.seconds(30),
      logGroup: logGroup,
    })

    // ---- SQS → Lambda Event Source Mapping ----
    fn.addEventSource(
      new lambdaEventSources.SqsEventSource(queue, {
        batchSize: 5,
        maxConcurrency: 5,
      }),
    )
  }
}
