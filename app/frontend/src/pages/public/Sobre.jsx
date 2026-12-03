import './Sobre.css'
import '../../components/layout/Tipografia.css'

function Sobre(){
    return(
        <div id='sobre' className='sobre'>
            <div className='sobre-container'>
                <div className='sobre-texto'>
                    <span className='sobre-tag'>O que é a PetCare?</span>
                    <h2>Amor, cuidado e profissionalismo para o seu melhor amigo</h2>
                    <p>
                        Na <strong>PetCare</strong>, entendemos que seu pet faz parte da família. Nosso espaço nasceu com o propósito de oferecer
                        um atendimento acolhedor, sem estresse e com profissionais apaixonados por animais.
                    </p>
                    <p>
                        Desde banhos relaxantes e tosas personalisadas, até consultas veterinárias de rotina e vacinação. Cada detalhe é pensado
                        para garantir a saúde e felicidade do seu bichinho.
                    </p>

                    <div className='sobre-diferenciais'>
                        <div className='diferencial-card'>
                            <h3>Equipe Especializada</h3>
                            <p>Veterinários e tosadores treinados para lidar com cada pet com cuidado e carinho.</p>
                        </div>
                        <div className='diferencial-card'>
                            <h3>Agendamento Fácil</h3>
                            <p>Marque horários online e rapidamente. Você pode acompanhar tudo pelo seu perfil.</p>
                        </div>
                        <div className='diferencial-card'>
                            <h3>Ambiente Seguro</h3>
                            <p>Espaço higienizado, climatizado e adaptado para cães e gatos.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Sobre