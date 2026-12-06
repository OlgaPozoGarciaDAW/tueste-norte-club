ALTER TABLE `clientes` ADD `estado_suscripcion` text DEFAULT 'activa' NOT NULL;--> statement-breakpoint
ALTER TABLE `clientes` ADD `pausa_iniciada_at` integer;--> statement-breakpoint
ALTER TABLE `clientes` ADD `pausa_finaliza_at` integer;