import './formulario-de-evento.estilos.css';
import { TituloFormulario } from '../TituloFormulario';
import { CampoDeFormulario } from '../CampoDeFormulario';
import { Label } from '../Label';
import { CampoDeEntrada } from '../CampoDeEntrada';
import { Botao } from '../Botao';
import { ListaSuspensa } from '../ListaSuspensa';

export function FormularioDeEvento() {
  return (
    <form className='form-evento'>
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>

      <div className='campos'>
        <CampoDeFormulario>
          <Label htmlFor='nomeEvento'>Qual o Nome do Evento?</Label>
          <CampoDeEntrada
            type='text'
            id='nomeEvento'
            placeholder='Summer dev hits'
            name='nomeEvento'
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor='dataEvento'>Data do Evento</Label>
          <CampoDeEntrada
            type='date'
            id='dataEvento'
            placeholder='Summer dev hits'
            name='dataEvento'
          />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor='temaEvento'>Tema do Evento?</Label>

          <ListaSuspensa
            type='select'
            id='temaEvento'
            placeholder='Selecione o tema'
            className='label'
            name='temaEvento'
          />
        </CampoDeFormulario>
      </div>

      <div className='acoes'>
        <Botao>Criar Evento</Botao>
      </div>
    </form>
  );
}
