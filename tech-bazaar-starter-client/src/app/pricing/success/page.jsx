import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";
import { Button, Card, CardBody, Link } from "@heroui/react";
import { subscription } from "@/lib/action/payment";

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id)
    throw new Error("Please provide a valid session_id (`cs_test_...`)");

  const {
    status,
    metadata,
    customer_details: { email: customerEmail },
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  if (status === "open") {
    return redirect("/");
  }

  if (status === "complete") {
    console.log(metadata);

    await subscription({ ...metadata, sessionId: session_id });

    return (
      <section
        id="success"
        className="min-h-[80vh] flex items-center justify-center p-4 bg-background"
      >
        <Card className="max-w-md w-full border border-divider shadow-2xl rounded-3xl p-6 sm:p-8 bg-content1/60 backdrop-blur-md">
          <div className="flex flex-col items-center text-center gap-6">
            {/* Animated Success Checkmark Ring */}
            <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center border border-success/20 shadow-inner animate-pulse">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>

            {/* Header Content */}
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Payment Successful!
              </h1>
              <p className="text-sm text-default-500 font-medium">
                Thank you for your purchase. We appreciate your business!
              </p>
            </div>

            {/* Info Box */}
            <div className="w-full bg-default-100/70 border border-divider rounded-2xl p-4 text-left flex flex-col gap-1.5">
              <span className="text-xs uppercase font-bold tracking-wider text-default-400">
                Confirmation Email
              </span>
              <p className="text-sm font-semibold text-foreground break-all">
                {customerEmail}
              </p>
              <p className="text-xs text-default-500 mt-1">
                A digital receipt and order details have been sent to this
                address.
              </p>
            </div>

            {/* Footer and Support */}
            <div className="w-full flex flex-col gap-3 pt-2">
              <p className="text-xs text-default-400 font-medium">
                If you have any questions or issues, please contact us at:
              </p>
              <Button
                as={Link}
                href="mailto:orders@example.com"
                variant="flat"
                color="primary"
                radius="xl"
                className="w-full font-semibold transition-transform active:scale-[0.98]"
              >
                orders@example.com
              </Button>

              <Button
                as={Link}
                href="/dashboard"
                variant="light"
                radius="xl"
                className="w-full text-default-600 font-medium mt-1"
              >
                Go to Dashboard
              </Button>
            </div>
          </div>
        </Card>
      </section>
    );
  }
}
