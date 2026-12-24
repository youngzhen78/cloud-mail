export default function getMailCopyDestination(env, recipient) {
	if (!env.MAIL_COPY_RULE || !recipient) return;

	try {
		const { from, to } = JSON.parse(env.MAIL_COPY_RULE);
		if (typeof from === 'string' && typeof to === 'string' &&
			from.trim().toLowerCase() === recipient.toLowerCase()) {
			return to.trim() || undefined;
		}
	} catch {
		console.error('Invalid MAIL_COPY_RULE configuration');
	}
}
