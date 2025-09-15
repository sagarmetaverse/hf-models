import { InferenceClient } from "@huggingface/inference";
import dotenv from "dotenv";
dotenv.config();

if (!process.env.HF_TOKEN) {
    throw new Error("Please set your HF_TOKEN in the .env file");
}

const client = new InferenceClient(process.env.HF_TOKEN);

const image = await client.textToImage({
    provider: "auto",
    model: "black-forest-labs/FLUX.1-dev",
    inputs: "Astronaut riding a horse",
    parameters: { num_inference_steps: 5 },
});

console.log(image);
