const nodemailer = require('nodemailer');

const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, //true para 465, false para outras
    auth: {
        user: '',
        pass: '',
    }
});

transport.sendMail({
    from: 'NTE almenara <>',
    to: '',
    subject: 'Enviando email com Nodemailer',
    html: '<h1>Olá, servidor!</h1> <p>Esse email foi enviado usando o Nodemailer</p>',
    text: 'Olá, servidor! Esse email foi enviado usando o Nodemailer',
}).then((response) => console.log('Email enviado com sucesso'))
.catch((err) => console.log('Erro ao enviar email: ', err));