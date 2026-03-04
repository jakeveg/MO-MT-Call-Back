import { Voice } from "@vonage/server-sdk";

export default async function handler(event, context) {
  const voice = new Voice();

  // Inbound call details
  const from = event.from;
  const regionUrl = event.region_url;

  // Build the correct Voice API base URL
  const apiBase = regionUrl
    ? `${regionUrl}/v1/calls`
    : "https://api.nexmo.com/v1/calls";

  // Wait 2 seconds before calling back
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Make the outbound callback
  try {
    await voice.createCall(
      {
        to: [{ type: "phone", number: from }],
        from: { type: "phone", number: "+447520691873" },
        ncco: [
          {
            action: "talk",
            text: "This is the Ericsson Mobile terminated call, This is the Ericsson Mobile terminated call."
          }
        ]
      },
      { apiHost: apiBase }
    );
  } catch (err) {
    console.error("Outbound call failed:", err);
  }

  // Return NCCO for the inbound call
  return {
    ncco: [
      {
        action: "talk",
        text: "This is the Ericsson Mobile originated call, This is the Ericsson Mobile originated call."
      }
    ]
  };
}
