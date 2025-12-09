class Api::V1::FuncionariosController < ApplicationController

  #protect_from_forgery with: :null_session
    def index
      @fucionarios = FuncionarioBarbearia.all
      render json: @fucionarios
    end


    def show
      @fucionarios =  FuncionarioBarbearia.find(params[:id])
      render json: @fucionarios
    end


    def create
      @fucionarios =  FuncionarioBarbearia.new(cliente_params)
      if @fucionarios.save
        render json: @fucionarios, status: :created
      else
        render json: @fucionarios.errors, status: :unprocessable_entity
      end

    end

    def update
      @fucionarios = FuncionarioBarbearia.find(params[:id])

      if @fucionarios.update(cliente_params)
        render json: @fucionarios, status: :ok
      else
        render json: @fucionarios.errors, status: :unprocessable_entity
      end


    end

    def destroy
      @fucionarios =  FuncionarioBarbearia.find_by(id: params[:id])
      if @fucionarios
        @fucionarios.destroy
        head :no_content
      else
        render json: { error: " Fucionario não encontrado" }, status: :not_found
      end
    end

    private
    def cliente_params

      params.require(:funcionario_barbearia).permit(:nome_do_barbeiro)
    end





  end
