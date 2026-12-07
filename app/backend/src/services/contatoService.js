import nodemailer from 'nodemailer';

const transportador = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

export const contatoService = {
    async enviar({ nome, email, assunto, mensagem }){
        if(!nome || !email || !assunto || !mensagem){
            throw { status: 400, message: 'Por favor, preencha os campos obrigatórios para enviar mensagem.' };
        }

        await transportador.sendMail({
            from: `"PetCare Contato" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_DESTINO,
            replyTo: email,
            subject: `[PetCare] ${assunto} - de ${nome}`,
            html: `
                <h3>Nova mensagem recebida pelo site PetCare</h3>
                <p><strong>Nome:</strong> ${nome}</p>
                <p><strong>E-mail do remetente:</strong> ${email}</p>
                <p><strong>Assunto:</strong> ${assunto}</p>
                <hr />
                <p><strong>Mensagem:</strong> ${mensagem}</p>
            `
        });
    }
};