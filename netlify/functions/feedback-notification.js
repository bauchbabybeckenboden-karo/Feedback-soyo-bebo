exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const data = JSON.parse(event.body);
    
    console.log("Feedback received:", {
      timestamp: new Date().toISOString(),
      data: data
    });

    // Here you can add email sending logic using a service like SendGrid, Mailgun, etc.
    // For now, we just log and return success
    
    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Feedback received successfully"
      })
    };
  } catch (error) {
    console.error("Error processing feedback:", error);
    return {
      statusCode: 400,
      body: JSON.stringify({
        success: false,
        message: "Error processing feedback"
      })
    };
  }
};
