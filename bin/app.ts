#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib'
import { SampleStack } from '../lib/sample-stack'

const app = new cdk.App()

const envKey = app.node.tryGetContext('env')
if (!envKey) throw new Error('Please specify env with context option. ex) cdk deploy -c env=tatsukoni')

const envVals = app.node.tryGetContext(envKey)
const account = envVals?.env?.account
const region = envVals?.env?.region
if (!account || !region) throw new Error(`Invalid environment: ${envKey}`)

new SampleStack(app, 'CdkSampleKonishiStack', {
  env: { account, region },
})
