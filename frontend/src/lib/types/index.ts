export interface User {
	id: string;
	name: string;
	email: string;
	createdAt: string;
}

export interface SMTPConfig {
	id: string;
	userId: string;
	name: string;
	host: string;
	port: number;
	secure: boolean;
	user: string;
	pass?: string;
	fromEmail: string;
	fromName: string;
	isDefault: boolean;
	createdAt: string;
}

export interface EmailJob {
	id: string;
	status: 'scheduled' | 'running' | 'paused' | 'completed' | 'failed';
	totalContacts: number;
	emailsSent: number;
	emailsFailed: number;
	currentBatch?: number;
	totalBatches?: number;
	startTime: string;
	scheduledTime?: string;
	config: {
		batchSize: number;
		batchDelay: number;
		emailDelay: number;
	};
}

export interface EmailLog {
	id: number;
	email: string;
	status: 'Sent' | 'Failed' | 'Error';
	firstName?: string;
	company?: string;
	subject?: string;
	timestamp: string;
	messageId?: string;
	message?: string;
}

export interface EmailStats {
	total: number;
	sent: number;
	failed: number;
	errors: number;
}

export interface ApiResponse<T = any> {
	success: boolean;
	message?: string;
	data?: T;
}
