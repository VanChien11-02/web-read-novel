package vn.audionovel.exception;

public class EmailAlreadyUsedException extends RuntimeException{
    public EmailAlreadyUsedException(){
        super("Email đã được sử dụng.");
    }
}
