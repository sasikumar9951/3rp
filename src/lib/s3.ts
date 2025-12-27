import {
  PutObjectCommand,
  S3Client,
  GetObjectCommand,
  type PutObjectCommandInput,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// const credentials = new Credentials({
//   accessKeyId: env.S3_BUCKET_ACCESS_KEY,
//   secretAccessKey: env.S3_BUCKET_SECRET_KEY,
// });

const region = process.env.AWS_REGION;
const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

if (!region || !accessKeyId || !secretAccessKey) {
  throw new Error("Missing required S3 environment variables.");
}

export const s3 = new S3Client({
  region,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

interface UploadToS3Args {
  bucketName?: string;
  path: string;
  file: Buffer;
  mimetype: string;
}

export async function uploadToS3({
  file,
  path,
  mimetype,
  bucketName = process.env.AWS_S3_BUCKET,
}: UploadToS3Args) {
  if (!bucketName) {
    throw new Error("S3 bucket name is required");
  }

  const params = {
    Bucket: bucketName,
    Key: path,
    Body: file,
    ContentType: mimetype,
    CacheControl: "no-store",
    // ACL: "public-read", 
  } satisfies PutObjectCommandInput;
  try {
    const command = new PutObjectCommand(params);
    return s3.send(command);
  } catch (error: unknown) {
    console.log(error);
    throw new Error(`Failed to upload file: ${path}. Error: ${error}`);
  }
}

export async function getPublicUrl(key: string): Promise<string> {
  const bucketName = process.env.AWS_S3_BUCKET;
  if (!bucketName) {
    throw new Error("S3 bucket name is required");
  }

  const region = process.env.AWS_REGION;
  if (!region) {
    throw new Error("AWS region is required");
  }

  // Return the direct public URL
  return `https://${bucketName}.s3.${region}.amazonaws.com/${key}`;
}

export async function getSignedimages(
  key: string,
  expiresIn: number = 3600 // 1 hour default
): Promise<string> {
  const bucketName = process.env.AWS_S3_BUCKET;
  if (!bucketName) {
    throw new Error("S3 bucket name is required");
  }

  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  return getSignedUrl(s3, command, { expiresIn });
}
