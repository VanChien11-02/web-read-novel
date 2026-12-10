package vn.audionovel.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.audionovel.model.service.DatabaseService;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/db")
public class DatabaseController {
    private final DatabaseService databaseService;

    public DatabaseController(DatabaseService databaseService){
        this.databaseService = databaseService;
    }

    @GetMapping("ping")
    public Map<String, String> ping(){
        String status = "Up";
        String DBName = databaseService.getCurrentDBName();
        if(DBName == null){
            status = "Down";
            DBName = "Null";
        }

        return Map.of("status", status,
                "database", DBName);
    }
}
