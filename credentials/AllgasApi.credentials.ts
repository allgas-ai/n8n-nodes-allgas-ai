import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export const API_VERSION = '2026-11-01';

export class AllgasApi implements ICredentialType {
	name = 'allgasApi';

	displayName = 'allgas API';

	documentationUrl = 'https://www.allgas.ai';

	icon = 'file:allgas.svg' as const;

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			placeholder: 'ag_live_...',
			description:
				'Your workspace API key, from Settings › API keys in your workspace. Needs crm:read and crm:write, operator:write to start agents, and admin:webhooks for the trigger.',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://api.allgas.ai/api/v1',
			description: 'The workspace public API v1. Change it only for staging or a self-hosted gateway.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
				'Api-Version': API_VERSION,
				Accept: 'application/json',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl.replace(/\\/+$/, "")}}',
			url: '/contacts',
			qs: { page_size: 1 },
		},
	};
}
