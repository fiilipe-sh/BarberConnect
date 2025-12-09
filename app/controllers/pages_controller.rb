class PagesController < ApplicationController
  def index_principal
  end



  def index_home
    @barbearias = InformacaoBarbearia.all
  end

  def termos
  end

end
