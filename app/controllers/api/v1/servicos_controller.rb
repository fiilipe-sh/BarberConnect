class Api::V1::ServicosController < ApplicationController
  skip_before_action :verify_authenticity_token

  #protect_from_forgery with: :null_session
    def index
      @servicos = ServicoBarbearia.all
      render json: @servicos
    end


    def show
      @servicos = ServicoBarbearia.find(params[:id])
      render json: @servicos
    end


    def create
      @servicos = ServicoBarbearia.new(cliente_params)
      if @servicos.save
        render json: @servicos, status: :created
      else
        render json: @servicos.errors, status: :unprocessable_entity
      end

    end

    def update
      @servicos =  ServicoBarbearia.find(params[:id])

      if @servicos.update(cliente_params)
        render json: @servicos, status: :ok
      else
        render json: @servicos.errors, status: :unprocessable_entity
      end


    end

    def destroy
      @servicos =  ServicoBarbearia.find_by(id: params[:id])
      if @servicos
        @servicos.destroy
        head :no_content
      else
        render json: { error: " Serviço não encontrado" }, status: :not_found
      end
    end

    private
    def cliente_params
      params.require(:servico_barbearia).permit(
        :nome_servico,
        :descricao_servico,
        :preco_servico,
        :barbearia_id
      )
    end
end

