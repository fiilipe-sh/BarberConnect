require "test_helper"

class ClienteControllerTest < ActionDispatch::IntegrationTest
  test "should get agendamento" do
    get cliente_agendamento_url
    assert_response :success
  end
end
