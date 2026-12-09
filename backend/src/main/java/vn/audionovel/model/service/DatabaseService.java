package vn.audionovel.model.service;

import org.springframework.stereotype.Service;
import vn.audionovel.model.repository.DatabaseRepository;

@Service
public class DatabaseService {
    private final DatabaseRepository databaseRepository;

    public DatabaseService(DatabaseRepository databaseRepository){
        this.databaseRepository = databaseRepository;
    }

    public String getCurrentDBName() {
        return databaseRepository.getCurrentDBName();
    }
}
