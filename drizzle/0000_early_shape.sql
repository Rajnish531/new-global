CREATE TABLE "consultations" (
	"id" serial PRIMARY KEY NOT NULL,
	"full_name" varchar(160) NOT NULL,
	"email" varchar(320) NOT NULL,
	"company" varchar(200),
	"country" varchar(120),
	"service" varchar(160) NOT NULL,
	"preferred_date" varchar(40) NOT NULL,
	"preferred_time" varchar(40) NOT NULL,
	"timezone" varchar(80) DEFAULT 'UTC' NOT NULL,
	"notes" text,
	"status" varchar(24) DEFAULT 'requested' NOT NULL,
	"email_delivered" boolean DEFAULT false NOT NULL,
	"email_error" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"full_name" varchar(160) NOT NULL,
	"email" varchar(320) NOT NULL,
	"company" varchar(200),
	"country" varchar(120),
	"phone" varchar(60),
	"service" varchar(160) NOT NULL,
	"budget" varchar(120),
	"timeline" varchar(120),
	"description" text NOT NULL,
	"preferred_contact" varchar(40),
	"status" varchar(24) DEFAULT 'new' NOT NULL,
	"email_delivered" boolean DEFAULT false NOT NULL,
	"email_error" text,
	"source_ip" varchar(64),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "enquiry_attachments" (
	"id" serial PRIMARY KEY NOT NULL,
	"enquiry_id" integer NOT NULL,
	"file_name" varchar(255) NOT NULL,
	"content_type" varchar(160) NOT NULL,
	"size_bytes" integer NOT NULL,
	"data" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "enquiry_attachments" ADD CONSTRAINT "enquiry_attachments_enquiry_id_enquiries_id_fk" FOREIGN KEY ("enquiry_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "consultations_created_at_idx" ON "consultations" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "consultations_status_idx" ON "consultations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "enquiries_created_at_idx" ON "enquiries" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "enquiries_status_idx" ON "enquiries" USING btree ("status");