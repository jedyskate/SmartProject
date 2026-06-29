import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfigService } from './config.service';
import {
  ApiResponse,
  HelloWorldCommand,
  GetUserConfigQuery,
  SearchUserConfigsQuery,
  UpsertUserConfigCommand,
  CreateUserConfigCommand,
  UserConfig,
  ResultSet,
} from '../models/user-config.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(ConfigService).apiUrl;

  helloWorld(name: string): Observable<ApiResponse<string>> {
    const body: HelloWorldCommand = { name };
    return this.http.post<ApiResponse<string>>(`${this.baseUrl}/api/Orleans/HelloWorld`, body);
  }

  searchUserConfigs(query: SearchUserConfigsQuery): Observable<ApiResponse<ResultSet<UserConfig>>> {
    return this.http.post<ApiResponse<ResultSet<UserConfig>>>(`${this.baseUrl}/api/UserConfig/SearchUserConfigs`, query);
  }

  getUserConfig(query: GetUserConfigQuery): Observable<ApiResponse<UserConfig>> {
    return this.http.post<ApiResponse<UserConfig>>(`${this.baseUrl}/api/UserConfig/GetUserConfig`, query);
  }

  createUserConfig(command: CreateUserConfigCommand): Observable<ApiResponse<UserConfig>> {
    return this.http.post<ApiResponse<UserConfig>>(`${this.baseUrl}/api/UserConfig/CreateUserConfig`, command);
  }

  upsertUserConfig(command: UpsertUserConfigCommand): Observable<ApiResponse<UserConfig>> {
    return this.http.post<ApiResponse<UserConfig>>(`${this.baseUrl}/api/UserConfig/UpsertUserConfig`, command);
  }
}
