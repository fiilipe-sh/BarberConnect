class Api::V1::BarbeariasController < ApplicationController
  protect_from_forgery with: :null_session
    def index
      @barbearias = InformacaoBarbearia.all
      render json: @barbearias
    end


    def show
      @barbearias = InformacaoBarbearia.find(params[:id])
      render json: @barbearias
    end


    def create
      @barbearias = InformacaoBarbearia.new(cliente_params)
      if @barbearias.save
        render json: @barbearias, status: :created
      else
        render json: @barbearias.errors, status: :unprocessable_entity
      end

    end

    def update
      @barbearias = InformacaoBarbearia.find(params[:id])

      if @barbearias.update(cliente_params)
        render json: @barbearias, status: :ok
      else
        render json: @barbearias.errors, status: :unprocessable_entity
      end


    end

    def destroy
      @barbearias =  InformacaoBarbearia.find_by(id: params[:id])
      if @barbearias
        @barbearias.destroy
        head :no_content
      else
        render json: { error: "Informaçoes da barbearia não encontradas" }, status: :not_found
      end
    end

    private
    def cliente_params

      params.require(:informacao_barbearia).permit(:nome_completo_gerente, :nome_da_barbearia, :foto_de_perfil_barbearia, :descricao_da_barbearia, :endereco_da_barbearia, :telefone_da_barbearia, :comodidades_da_barbearia, :horario_de_abertura, :horario_de_fechamento, :preco_maximo, :preco_minimo)
    end





end

