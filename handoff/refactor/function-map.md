# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,045、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22401 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30166 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29208 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23774 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22145 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5070 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27071 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25195 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15968 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33600 | 202 | settings | 0520-settings.js |
| openPlot | 13137 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21231 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24413 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31876 | 191 | tools | 0480-tools-1.js |
| openWhole | 8683 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18554 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20225 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19316 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16191 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21023 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30903 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28809 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10952 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25502 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31634 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16756 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15713 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15468 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13814 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20697 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11114 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1532 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2522 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27301 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1404 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10416 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1539 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2028 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2263 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25675 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7837 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2487 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25803 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29082 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1536 | 45 | 2 | keepLine, releaseKept |
| histSel | 1512 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1541 | 7 | 2 | liveCell, liveCellOff |
| page | 1823 | 7 | 2 | setPage, settingsChanged |
| sugData | 11994 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35673 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1512 | 4 | 2 | closeNews, showNews |
| memory | 1514 | 4 | 2 | memAdd, memOp |
| fromBand | 1542 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5047 | 3 | 2 | commit, commitWork |
| stopping | 5047 | 3 | 2 | commit, commitWork |
| skinTip | 35738 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1512 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1541 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1612 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1540 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5047 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11454 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11994 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34416 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3090 | 11 | 1 | startEngine |
| ansNos | 1421 | 8 | 1 | setAnsNos |
| PRO | 987 | 6 | 1 | proChanged |
| keysFolded | 2072 | 6 | 1 | foldKeys |
| dualKeys | 2028 | 5 | 1 | applyDualKeys |
| histTouching | 1555 | 4 | 1 | histTouchEnd |
| rpnKeys | 1981 | 4 | 1 | buildKeypad |
| digitsSeen | 26516 | 4 | 1 | digitsMark |
| histReveal | 1545 | 3 | 1 | revealHistLine |
| pinch | 1672 | 3 | 1 | bindPinch |
| engineName | 33929 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1540 | 2 | 1 | showPreview |
| progEl | 2200 | 2 | 1 | progBand |
| previewTimer | 3090 | 2 | 1 | exprChanged |
| busyTimer | 5047 | 2 | 1 | commitWork |
| flashTimer | 5341 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 726 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 746 | 4 | — | 0050-number-format.js |
| localeFormat | 753 | 11 | — | 0050-number-format.js |
| groupLike | 771 | 14 | — | 0050-number-format.js |
| applyNumFmt | 786 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 808 | 13 | — | 0050-number-format.js |
| isDigit | 821 | 1 | — | 0050-number-format.js |
| ungroupDots | 827 | 4 | — | 0050-number-format.js |
| toInternal | 831 | 10 | — | 0050-number-format.js |
| toDisplay | 842 | 8 | — | 0050-number-format.js |
| mathSource | 866 | 13 | — | 0050-number-format.js |
| commaMath | 880 | 17 | — | 0050-number-format.js |
| decSign | 898 | 1 | — | 0050-number-format.js |
| digitSpaces | 910 | 21 | — | 0050-number-format.js |
| groupedRun | 934 | 11 | — | 0050-number-format.js |
| formatProblem | 946 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 988 | 8 | — | 0060-pro.js |
| proOffered | 996 | 1 | — | 0060-pro.js |
| hasPro | 997 | 1 | — | 0060-pro.js |
| proGate | 1068 | 6 | — | 0060-pro.js |
| maxPrecision | 1074 | 1 | — | 0060-pro.js |
| try3dLeft | 1084 | 4 | — | 0060-pro.js |
| can3d | 1088 | 1 | — | 0060-pro.js |
| may3d | 1090 | 1 | — | 0060-pro.js |
| open3dOk | 1092 | 6 | — | 0060-pro.js |
| startTry3d | 1098 | 6 | — | 0060-pro.js |
| endTry3d | 1105 | 7 | — | 0060-pro.js |
| showTry3d | 1112 | 1 | — | 0060-pro.js |
| trycadLeft | 1117 | 1 | — | 0060-pro.js |
| trycadMark | 1121 | 1 | — | 0060-pro.js |
| trycadWasOn | 1122 | 1 | — | 0060-pro.js |
| cadOk | 1123 | 12 | — | 0060-pro.js |
| endTrycad | 1135 | 6 | — | 0060-pro.js |
| left3d | 1143 | 6 | — | 0060-pro.js |
| reviewApi | 1173 | 4 | — | 0060-pro.js |
| reviewRec | 1177 | 1 | — | 0060-pro.js |
| installTime | 1185 | 6 | — | 0060-pro.js |
| reviewWhy | 1192 | 22 | — | 0060-pro.js |
| reviewMoment | 1215 | 6 | — | 0060-pro.js |
| askReview | 1221 | 6 | — | 0060-pro.js |
| reviewNote | 1227 | 1 | — | 0060-pro.js |
| noteUse | 1233 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1238 | 9 | — | 0060-pro.js |
| reviewDone | 1248 | 7 | — | 0060-pro.js |
| decimalsOnly | 1262 | 1 | — | 0060-pro.js |
| optsFor | 1263 | 4 | — | 0060-pro.js |
| addNotes | 1270 | 4 | — | 0060-pro.js |
| exactBeside | 1277 | 4 | — | 0060-pro.js |
| plainerForms | 1281 | 16 | — | 0060-pro.js |
| engineOpts | 1297 | 7 | — | 0060-pro.js |
| timeLimit | 1311 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1329 | 14 | — | 0070-history.js |
| histLineCheck | 1369 | 16 | — | 0070-history.js |
| validAnsNo | 1385 | 1 | — | 0070-history.js |
| histNoOf | 1403 | 1 | — | 0070-history.js |
| numberLines | 1406 | 6 | histNo | 0070-history.js |
| ansSkip | 1420 | 1 | — | 0070-history.js |
| setAnsNos | 1429 | 4 | ansNos | 0070-history.js |
| ansOf | 1435 | 13 | — | 0070-history.js |
| ansFollowHistory | 1450 | 12 | — | 0070-history.js |
| ansNowIndex | 1463 | 6 | — | 0070-history.js |
| toAsk | 1484 | 1 | — | 0070-history.js |
| askUses | 1485 | 16 | — | 0070-history.js |
| saveHistoryNow | 1502 | 1 | — | 0070-history.js |
| trimHistory | 1505 | 6 | — | 0070-history.js |
| clip | 1517 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1566 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1572 | 1 | — | 0080-elements-1.js |
| histUser | 1573 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1574 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1600 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1615 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1626 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1648 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1654 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1673 | 1 | — | 0080-elements-1.js |
| pinchApply | 1676 | 9 | — | 0080-elements-1.js |
| freezeLong | 1689 | 9 | — | 0080-elements-1.js |
| thawLong | 1698 | 1 | — | 0080-elements-1.js |
| bindPinch | 1699 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1809 | 1 | — | 0080-elements-1.js |
| makeKey | 1848 | 44 | — | 0080-elements-1.js |
| bindPress | 1895 | 26 | — | 0080-elements-1.js |
| openVarPop | 1924 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1938 | 1 | — | 0080-elements-1.js |
| symPage | 1942 | 22 | — | 0080-elements-1.js |
| symFields | 1965 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1982 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2030 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2053 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2054 | 12 | — | 0080-elements-1.js |
| foldKeys | 2073 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2089 | 35 | — | 0080-elements-1.js |
| setPage | 2124 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2137 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2150 | 9 | — | 0080-elements-1.js |
| progOn | 2170 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2171 | 4 | — | 0080-elements-1.js |
| progType | 2176 | 7 | — | 0080-elements-1.js |
| progInt | 2184 | 5 | — | 0080-elements-1.js |
| progParts | 2189 | 11 | — | 0080-elements-1.js |
| progBand | 2201 | 10 | progEl | 0080-elements-1.js |
| progSave | 2211 | 1 | — | 0080-elements-1.js |
| rpnClean | 2227 | 9 | — | 0080-elements-1.js |
| rpnItem | 2237 | 8 | — | 0080-elements-1.js |
| rpnLine | 2246 | 1 | — | 0080-elements-1.js |
| rpnFill | 2248 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2255 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2262 | 1 | — | 0080-elements-1.js |
| rpnSave | 2264 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2265 | 1 | — | 0080-elements-1.js |
| rpnKey | 2269 | 7 | — | 0080-elements-1.js |
| rpnArg | 2279 | 14 | — | 0080-elements-1.js |
| rpnWork | 2296 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2306 | 1 | — | 0080-elements-1.js |
| rpnTake | 2307 | 15 | — | 0080-elements-1.js |
| rpnOp | 2322 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2347 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2358 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2369 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2375 | 7 | — | 0080-elements-1.js |
| rpnShown | 2386 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2399 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2430 | 6 | — | 0080-elements-1.js |
| progRefresh | 2437 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2442 | 37 | — | 0080-elements-1.js |
| offerUndo | 2488 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2493 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2511 | 8 | — | 0080-elements-1.js |
| tgt | 2523 | 1 | — | 0080-elements-1.js |
| targetChanged | 2524 | 1 | — | 0080-elements-1.js |
| boxSelected | 2526 | 1 | — | 0080-elements-1.js |
| insert | 2527 | 32 | — | 0080-elements-1.js |
| naturalKey | 2564 | 17 | — | 0080-elements-1.js |
| naturalMove | 2583 | 11 | — | 0080-elements-1.js |
| mlOn | 2601 | 1 | — | 0080-elements-1.js |
| mlLoad | 2602 | 10 | — | 0080-elements-1.js |
| mlSetup | 2613 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2642 | 1 | — | 0080-elements-1.js |
| mlFromField | 2645 | 12 | — | 0080-elements-1.js |
| mlChanged | 2658 | 12 | — | 0080-elements-1.js |
| mlTidy | 2673 | 5 | — | 0080-elements-1.js |
| mlWords | 2679 | 5 | — | 0080-elements-1.js |
| mlTeX | 2689 | 15 | — | 0080-elements-1.js |
| mlInsert | 2705 | 11 | — | 0080-elements-1.js |
| mlAction | 2717 | 9 | — | 0080-elements-1.js |
| action | 2726 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2816 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2934 | 14 | — | 0080-elements-1.js |
| autosize | 2948 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2970 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2977 | 15 | — | 0080-elements-1.js |
| revealX | 2992 | 15 | — | 0080-elements-1.js |
| focusExpr | 3007 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3025 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3057 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3073 | 7 | — | 0090-elements-2.js |
| normalizeField | 3080 | 7 | — | 0090-elements-2.js |
| noteField | 3097 | 9 | — | 0090-elements-2.js |
| stepField | 3106 | 13 | — | 0090-elements-2.js |
| syncTyping | 3121 | 1 | — | 0090-elements-2.js |
| exprChanged | 3122 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3143 | 1 | — | 0090-elements-2.js |
| updateMathView | 3147 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3177 | 8 | — | 0090-elements-2.js |
| mathMarks | 3188 | 9 | — | 0090-elements-2.js |
| naturalSource | 3200 | 8 | — | 0090-elements-2.js |
| revealAt | 3208 | 10 | — | 0090-elements-2.js |
| revealIn | 3219 | 5 | — | 0090-elements-2.js |
| inputNotes | 3256 | 80 | — | 0090-elements-2.js |
| withNotes | 3337 | 10 | — | 0090-elements-2.js |
| previewFor | 3349 | 25 | — | 0090-elements-2.js |
| runPreview | 3374 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3411 | 16 | — | 0090-elements-2.js |
| shownText | 3428 | 6 | — | 0090-elements-2.js |
| displayResult | 3434 | 6 | — | 0090-elements-2.js |
| copyResultText | 3442 | 5 | — | 0090-elements-2.js |
| latexOf | 3450 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3484 | 20 | — | 0090-elements-2.js |
| ungroupText | 3506 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3512 | 4 | — | 0090-elements-2.js |
| resultText | 3516 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3527 | 40 | — | 0090-elements-2.js |
| supText | 3580 | 1 | — | 0090-elements-2.js |
| topApprox | 3582 | 13 | — | 0090-elements-2.js |
| resultLines | 3596 | 7 | — | 0090-elements-2.js |
| hasUnits | 3604 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3609 | 7 | — | 0090-elements-2.js |
| numberNodes | 3619 | 41 | — | 0090-elements-2.js |
| plainInto | 3661 | 13 | — | 0090-elements-2.js |
| groupText | 3680 | 14 | — | 0090-elements-2.js |
| mathWords | 3698 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3762 | 8 | — | 0090-elements-2.js |
| mjLoad | 3776 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3796 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3833 | 7 | — | 0090-elements-2.js |
| showResult | 3840 | 20 | — | 0090-elements-2.js |
| fitLines | 3862 | 27 | — | 0090-elements-2.js |
| mathResult | 3895 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4035 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4036 | 6 | — | 0090-elements-2.js |
| endsOpen | 4043 | 1 | — | 0090-elements-2.js |
| localMessage | 4044 | 13 | — | 0090-elements-2.js |
| sayable | 4065 | 1 | — | 0090-elements-2.js |
| POLE | 4066 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4067 | 1 | — | 0090-elements-2.js |
| typedCall | 4069 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4080 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4093 | 1 | — | 0100-giac-1.js |
| casKind | 4094 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4113 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4125 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4135 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4145 | 10 | — | 0100-giac-1.js |
| casHint | 4156 | 13 | — | 0100-giac-1.js |
| casLoad | 4172 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4176 | 9 | — | 0100-giac-1.js |
| casFailText | 4187 | 1 | — | 0100-giac-1.js |
| casPlain | 4194 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4195 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4200 | 6 | — | 0100-giac-1.js |
| casSame | 4208 | 5 | — | 0100-giac-1.js |
| casNum | 4229 | 6 | — | 0100-giac-1.js |
| casClose | 4237 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4242 | 1 | — | 0100-giac-1.js |
| listOf | 4243 | 1 | — | 0100-giac-1.js |
| casCheck | 4244 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4352 | 5 | — | 0100-giac-1.js |
| casDefinite | 4362 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4414 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4446 | 23 | — | 0100-giac-1.js |
| topSplit | 4470 | 9 | — | 0100-giac-1.js |
| casAngled | 4485 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4491 | 12 | — | 0100-giac-1.js |
| casTry | 4503 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4638 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4657 | 65 | — | 0100-giac-1.js |
| topArgs | 4723 | 10 | — | 0100-giac-1.js |
| engineForm | 4737 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4738 | 77 | — | 0100-giac-1.js |
| exactAgain | 4826 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4837 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4874 | 15 | — | 0100-giac-1.js |
| quantityName | 4889 | 1 | — | 0100-giac-1.js |
| dimText | 4891 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4903 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4908 | 25 | — | 0100-giac-1.js |
| showPreview | 4941 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4953 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4954 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4955 | 36 | — | 0100-giac-1.js |
| inchHint | 4994 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5005 | 1 | — | 0100-giac-1.js |
| symbolNote | 5008 | 20 | — | 0100-giac-1.js |
| inchNote | 5028 | 11 | — | 0100-giac-1.js |
| cutMessage | 5040 | 6 | — | 0100-giac-1.js |
| commit | 5058 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5070 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5335 | 1 | — | 0100-giac-1.js |
| keptStale | 5336 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5338 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5342 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5349 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5393 | 19 | — | 0100-giac-1.js |
| releaseKept | 5414 | 31 | kept | 0100-giac-1.js |
| keptCut | 5450 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5498 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5521 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5531 | 16 | — | 0100-giac-1.js |
| definitionMade | 5547 | 27 | — | 0100-giac-1.js |
| setInput | 5574 | 8 | — | 0100-giac-1.js |
| hasAns | 5588 | 1 | — | 0110-giac-2.js |
| ansResolved | 5589 | 13 | — | 0110-giac-2.js |
| ansAgain | 5607 | 22 | ansLater | 0110-giac-2.js |
| announce | 5652 | 7 | — | 0110-giac-2.js |
| formBoxes | 5685 | 1 | — | 0110-giac-2.js |
| cfRow | 5687 | 1 | — | 0110-giac-2.js |
| cfCol | 5688 | 1 | — | 0110-giac-2.js |
| cfOp | 5689 | 1 | — | 0110-giac-2.js |
| cfBig | 5690 | 1 | — | 0110-giac-2.js |
| cfT | 5691 | 1 | — | 0110-giac-2.js |
| cfLbl | 5692 | 1 | — | 0110-giac-2.js |
| textWidth | 5792 | 1 | — | 0110-giac-2.js |
| cfTeX | 5794 | 1 | — | 0110-giac-2.js |
| renderTeX | 5795 | 4 | — | 0110-giac-2.js |
| scanBox | 5803 | 11 | — | 0110-giac-2.js |
| boxText | 5815 | 5 | — | 0110-giac-2.js |
| isName | 5820 | 1 | — | 0110-giac-2.js |
| asUnknown | 5823 | 5 | — | 0110-giac-2.js |
| formUnknown | 5831 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5833 | 9 | — | 0110-giac-2.js |
| formVar | 5843 | 5 | — | 0110-giac-2.js |
| formValue | 5848 | 10 | — | 0110-giac-2.js |
| eqNames | 5859 | 4 | — | 0110-giac-2.js |
| countEq | 5863 | 1 | — | 0110-giac-2.js |
| formProblems | 5865 | 36 | — | 0110-giac-2.js |
| formMissing | 5902 | 9 | — | 0110-giac-2.js |
| openForm | 5912 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6033 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6095 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6119 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6169 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6173 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6208 | 7 | — | 0110-giac-2.js |
| showCellPos | 6215 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6220 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6248 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6258 | 1 | — | 0110-giac-2.js |
| buildEquations | 6259 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6293 | 2 | — | 0110-giac-2.js |
| removeEquation | 6295 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6306 | 6 | — | 0110-giac-2.js |
| eqSide | 6313 | 5 | — | 0110-giac-2.js |
| solveExpr | 6318 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6332 | 4 | — | 0110-giac-2.js |
| closeForm | 6336 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6348 | 4 | — | 0110-giac-2.js |
| focusBox | 6355 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6364 | 11 | — | 0110-giac-2.js |
| formEnter | 6378 | 17 | — | 0110-giac-2.js |
| formChanged | 6395 | 63 | — | 0110-giac-2.js |
| revealResult | 6462 | 14 | — | 0110-giac-2.js |
| formInsert | 6477 | 17 | — | 0110-giac-2.js |
| formCalculate | 6494 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6527 | 8 | — | 0110-giac-2.js |
| formRestore | 6535 | 8 | — | 0110-giac-2.js |
| formRemember | 6544 | 19 | — | 0110-giac-2.js |
| keepDraft | 6566 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6571 | 5 | — | 0110-giac-2.js |
| formStep | 6577 | 14 | — | 0110-giac-2.js |
| formClear | 6591 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6602 | 23 | — | 0110-giac-2.js |
| matrixCells | 6626 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6636 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6649 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6666 | 11 | — | 0110-giac-2.js |
| pasteValue | 6679 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6687 | 10 | — | 0110-giac-2.js |
| pastedValues | 6698 | 12 | — | 0110-giac-2.js |
| pasteText | 6712 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6718 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6785 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6794 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6823 | 27 | — | 0110-giac-2.js |
| parseBlock | 6850 | 17 | — | 0110-giac-2.js |
| formPaste | 6867 | 42 | — | 0110-giac-2.js |
| splitTop | 6911 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6922 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6965 | 8 | — | 0110-giac-2.js |
| hasX | 6979 | 1 | — | 0110-giac-2.js |
| hasVar | 6980 | 1 | — | 0110-giac-2.js |
| r6 | 6981 | 1 | — | 0110-giac-2.js |
| eqVars | 6982 | 4 | — | 0110-giac-2.js |
| formGraphable | 6986 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7006 | 11 | — | 0110-giac-2.js |
| around | 7017 | 1 | — | 0110-giac-2.js |
| pairText | 7018 | 1 | — | 0110-giac-2.js |
| formGraph | 7019 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7103 | 11 | — | 0120-giac-3.js |
| plotSystem | 7115 | 15 | — | 0120-giac-3.js |
| matrixRows | 7141 | 15 | — | 0120-giac-3.js |
| graphRoute | 7156 | 32 | — | 0120-giac-3.js |
| graphOf | 7188 | 23 | — | 0120-giac-3.js |
| graphLabel | 7212 | 2 | — | 0120-giac-3.js |
| plottable | 7219 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7228 | 1 | — | 0120-giac-3.js |
| beforeClose | 7230 | 4 | — | 0120-giac-3.js |
| selectBox | 7236 | 17 | — | 0120-giac-3.js |
| firstPart | 7255 | 5 | — | 0120-giac-3.js |
| referenceParts | 7273 | 1 | — | 0120-giac-3.js |
| referenceText | 7274 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7275 | 1 | — | 0120-giac-3.js |
| lineRefs | 7277 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7278 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7300 | 16 | — | 0120-giac-3.js |
| rowValue | 7321 | 7 | — | 0120-giac-3.js |
| insertText | 7331 | 7 | — | 0120-giac-3.js |
| wrapValue | 7338 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7352 | 7 | — | 0120-giac-3.js |
| roundHowText | 7360 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7366 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7391 | 4 | — | 0120-giac-3.js |
| halfUlp | 7396 | 5 | — | 0120-giac-3.js |
| keptValue | 7408 | 7 | — | 0120-giac-3.js |
| applyUnc | 7417 | 10 | — | 0120-giac-3.js |
| settlePM | 7431 | 1 | — | 0120-giac-3.js |
| settleUnc | 7436 | 21 | — | 0120-giac-3.js |
| pmRight | 7475 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7476 | 1 | — | 0120-giac-3.js |
| lossKind | 7477 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7492 | 1 | — | 0120-giac-3.js |
| lossFound | 7495 | 17 | — | 0120-giac-3.js |
| settleLoss | 7514 | 31 | — | 0120-giac-3.js |
| lossPreview | 7547 | 6 | — | 0120-giac-3.js |
| decParts | 7555 | 6 | — | 0120-giac-3.js |
| sigDigits | 7562 | 1 | — | 0120-giac-3.js |
| roundSig | 7564 | 12 | — | 0120-giac-3.js |
| decAgree | 7577 | 7 | — | 0120-giac-3.js |
| curPrecision | 7585 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7589 | 1 | — | 0120-giac-3.js |
| ansBack | 7605 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7624 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7627 | 1 | — | 0120-giac-3.js |
| bigTried | 7628 | 1 | — | 0120-giac-3.js |
| hpGet | 7629 | 1 | — | 0120-giac-3.js |
| selUnc | 7633 | 5 | — | 0120-giac-3.js |
| lineUsable | 7639 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7641 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7645 | 5 | — | 0120-giac-3.js |
| refApprox | 7651 | 10 | — | 0120-giac-3.js |
| refineRefs | 7665 | 30 | — | 0120-giac-3.js |
| lineAgain | 7700 | 1 | — | 0120-giac-3.js |
| bigExact | 7701 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7743 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7755 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7761 | 4 | — | 0120-giac-3.js |
| insertResult | 7766 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7804 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7813 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7815 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7821 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7822 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7830 | 1 | — | 0120-giac-3.js |
| renderHistory | 7838 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7877 | 4 | — | 0120-giac-3.js |
| drawOlder | 7881 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7896 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7900 | 12 | — | 0120-giac-3.js |
| historyItem | 7913 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7976 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8002 | 16 | — | 0120-giac-3.js |
| oneItems | 8023 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8024 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8025 | 11 | — | 0120-giac-3.js |
| oneLines | 8036 | 14 | — | 0120-giac-3.js |
| edgeFade | 8052 | 6 | — | 0120-giac-3.js |
| fadeSel | 8062 | 1 | — | 0120-giac-3.js |
| fadesIn | 8063 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8076 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8085 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8111 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8162 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8163 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8171 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8205 | 89 | — | 0120-giac-3.js |
| functionOfX | 8297 | 8 | — | 0120-giac-3.js |
| outerParens | 8306 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8325 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8384 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8394 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8404 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8417 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8421 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8433 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8444 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8447 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8467 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8473 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8474 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8481 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8508 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8528 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8641 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8683 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8872 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8937 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8969 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8989 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10101 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10113 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10136 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10139 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10143 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10160 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10161 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10173 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10184 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10246 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10285 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10400 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10442 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10449 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10450 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10463 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10464 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10465 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10471 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10497 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10505 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10571 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10613 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10622 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10631 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10640 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10650 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10664 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10680 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10685 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10697 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10698 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10699 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10701 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10704 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10711 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10723 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10724 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10726 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10735 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10738 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10749 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10750 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10767 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10782 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10783 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10785 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10832 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10850 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10858 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10879 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10880 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10891 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10904 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10938 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10952 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11106 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11115 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11133 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11142 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11163 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11169 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11190 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11196 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11206 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11221 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11253 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11258 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11297 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11316 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11360 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11427 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11435 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11455 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11460 | 14 | — | 0160-examples.js |
| runStarter | 11474 | 6 | nextOpts | 0160-examples.js |
| useExample | 11624 | 5 | — | 0160-examples.js |
| openExamples | 11629 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11663 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11698 | 7 | — | 0170-catalogs.js |
| catName | 11742 | 1 | — | 0170-catalogs.js |
| openCatalog | 11861 | 73 | — | 0170-catalogs.js |
| catalogRow | 11934 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11967 | 11 | — | 0170-catalogs.js |
| useItem | 11978 | 5 | — | 0170-catalogs.js |
| unitText | 12020 | 5 | — | 0170-catalogs.js |
| loadSugData | 12025 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12032 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12060 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12076 | 15 | — | 0170-catalogs.js |
| unitsIn | 12093 | 14 | — | 0170-catalogs.js |
| unitNote | 12107 | 1 | — | 0170-catalogs.js |
| conversionChips | 12109 | 13 | — | 0170-catalogs.js |
| nameChips | 12124 | 40 | — | 0170-catalogs.js |
| unitCategory | 12165 | 4 | — | 0170-catalogs.js |
| showSuggest | 12169 | 11 | — | 0170-catalogs.js |
| applySuggest | 12181 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12202 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12244 | 62 | — | 0170-catalogs.js |
| argContext | 12311 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12329 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12365 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12393 | 1 | — | 0180-plot.js |
| topParts | 12395 | 12 | — | 0180-plot.js |
| topEquals | 12408 | 9 | — | 0180-plot.js |
| lineItems | 12420 | 28 | — | 0180-plot.js |
| equal2dKey | 12452 | 1 | — | 0180-plot.js |
| equal2dFor | 12453 | 9 | — | 0180-plot.js |
| plotItems | 12462 | 7 | — | 0180-plot.js |
| itemDefines | 12472 | 1 | — | 0180-plot.js |
| boxKind | 12486 | 1 | — | 0180-plot.js |
| tRange | 12488 | 1 | — | 0180-plot.js |
| sampleCurve | 12490 | 27 | — | 0180-plot.js |
| marchCells | 12519 | 48 | — | 0180-plot.js |
| gridAxis | 12567 | 1 | — | 0180-plot.js |
| computeImplicit | 12569 | 50 | — | 0180-plot.js |
| implicitWindow | 12620 | 8 | — | 0180-plot.js |
| shownExpr | 12631 | 1 | — | 0180-plot.js |
| setItems | 12632 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12672 | 1 | — | 0190-sliders.js |
| sliderLetters | 12674 | 13 | — | 0190-sliders.js |
| withSliders | 12688 | 4 | — | 0190-sliders.js |
| sliderOf | 12695 | 9 | — | 0190-sliders.js |
| sliderSet | 12704 | 5 | — | 0190-sliders.js |
| sliderNum | 12710 | 5 | — | 0190-sliders.js |
| sliderValues | 12715 | 5 | — | 0190-sliders.js |
| sliderShown | 12720 | 1 | — | 0190-sliders.js |
| sliderBox | 12723 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12849 | 22 | — | 0190-sliders.js |
| sliderGif | 12873 | 39 | — | 0190-sliders.js |
| frameWithBand | 12913 | 12 | — | 0190-sliders.js |
| closedCurve | 12927 | 6 | — | 0190-sliders.js |
| selfCrossings | 12939 | 35 | — | 0190-sliders.js |
| crossesItself | 12974 | 38 | — | 0190-sliders.js |
| overlapShare | 13015 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13051 | 1 | — | 0190-sliders.js |
| curveValue | 13052 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13066 | 23 | — | 0190-sliders.js |
| computeCurves | 13089 | 9 | — | 0190-sliders.js |
| curvesBox | 13099 | 8 | — | 0190-sliders.js |
| drawCurves | 13107 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13127 | 10 | — | 0190-sliders.js |
| openPlot | 13137 | 197 | — | 0190-sliders.js |
| openPlotWith | 13342 | 30 | — | 0190-sliders.js |
| askEngine | 13378 | 4 | — | 0190-sliders.js |
| numValue | 13386 | 4 | — | 0190-sliders.js |
| exactText | 13391 | 4 | — | 0190-sliders.js |
| applyPending | 13396 | 45 | — | 0190-sliders.js |
| compute | 13441 | 92 | — | 0190-sliders.js |
| autoView | 13533 | 50 | — | 0190-sliders.js |
| ctlRoom | 13584 | 4 | — | 0190-sliders.js |
| withoutRoom | 13589 | 5 | — | 0190-sliders.js |
| gifRoom | 13595 | 5 | — | 0190-sliders.js |
| niceStep | 13600 | 6 | — | 0190-sliders.js |
| engineNum | 13607 | 3 | — | 0190-sliders.js |
| fmt | 13611 | 7 | — | 0190-sliders.js |
| gridValues | 13620 | 8 | — | 0190-sliders.js |
| viewOk | 13629 | 4 | — | 0190-sliders.js |
| draw | 13633 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13744 | 27 | — | 0190-sliders.js |
| shortValue | 13773 | 10 | — | 0190-sliders.js |
| zoom | 13783 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13814 | 134 | — | 0190-sliders.js |
| showPoint | 13948 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13974 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14023 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14024 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14029 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14045 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14049 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14050 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14065 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14092 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14102 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14123 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14175 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14182 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14191 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14202 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14213 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14224 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14248 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14261 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14282 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14289 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14296 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14315 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14333 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14335 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14348 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14377 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14382 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14395 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14403 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14405 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14424 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14447 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14453 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14460 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14479 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14505 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14517 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14530 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14537 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14538 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14540 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14541 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14547 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14564 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14591 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14659 | 56 | — | 0230-area.js |
| syncAreaBox | 14716 | 8 | — | 0230-area.js |
| setAreaOpen | 14726 | 11 | — | 0230-area.js |
| revToggled | 14739 | 11 | — | 0230-area.js |
| revFailed | 14758 | 6 | — | 0230-area.js |
| revLit | 14764 | 1 | — | 0230-area.js |
| revTo3d | 14765 | 25 | — | 0230-area.js |
| revHint | 14792 | 5 | — | 0230-area.js |
| revReady | 14799 | 7 | — | 0230-area.js |
| buildShapes | 14810 | 27 | — | 0230-area.js |
| buildShapes2d | 14837 | 1 | — | 0230-area.js |
| drawShape2d | 14840 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14851 | 19 | — | 0230-area.js |
| areaG | 14870 | 1 | — | 0230-area.js |
| areaTyped | 14874 | 1 | — | 0230-area.js |
| areaPairChanged | 14875 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14942 | 16 | — | 0230-area.js |
| findCrossings | 14960 | 32 | — | 0230-area.js |
| niceNumber | 14994 | 14 | — | 0230-area.js |
| short | 15008 | 1 | — | 0230-area.js |
| numberPart | 15010 | 4 | — | 0230-area.js |
| splitRoots | 15015 | 8 | — | 0230-area.js |
| computeArea | 15026 | 10 | — | 0230-area.js |
| areaKey | 15037 | 4 | — | 0230-area.js |
| showAreaMode | 15041 | 7 | — | 0230-area.js |
| setAreaMode | 15048 | 11 | — | 0230-area.js |
| revealArea | 15060 | 9 | — | 0230-area.js |
| computeAreaOnly | 15070 | 72 | — | 0230-area.js |
| numberPartVec | 15142 | 1 | — | 0230-area.js |
| seriesY | 15145 | 11 | — | 0230-area.js |
| drawArea | 15156 | 88 | — | 0230-area.js |
| fmtK | 15245 | 5 | — | 0230-area.js |
| revState | 15251 | 4 | — | 0230-area.js |
| revUndoable | 15255 | 12 | — | 0230-area.js |
| revRestore | 15267 | 7 | — | 0230-area.js |
| revOpen | 15275 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15294 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15295 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15297 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15302 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15312 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15315 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15328 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15362 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15369 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15377 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15397 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15407 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15411 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15466 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15468 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15606 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15633 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15713 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15857 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15889 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15902 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15918 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15919 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15921 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15933 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15946 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15953 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15957 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15968 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16174 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16191 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16357 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16375 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16378 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16402 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16422 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16429 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16454 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16467 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16533 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16647 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16682 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16695 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16725 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16747 | 1 | — | 0260-volume.js |
| shapeTo3d | 16749 | 7 | — | 0260-volume.js |
| buildVolume3d | 16756 | 143 | — | 0260-volume.js |
| volumeAuto | 16901 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16913 | 6 | — | 0260-volume.js |
| drawSphere | 16921 | 25 | — | 0260-volume.js |
| clearVolume | 16947 | 8 | — | 0260-volume.js |
| setVolumeShade | 16957 | 15 | — | 0260-volume.js |
| solidNow | 16980 | 7 | — | 0260-volume.js |
| showSolidValues | 16987 | 17 | — | 0260-volume.js |
| solidRefresh | 17005 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17010 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17017 | 30 | — | 0260-volume.js |
| volumeSetup | 17048 | 10 | — | 0260-volume.js |
| realRegion | 17068 | 9 | — | 0260-volume.js |
| findRealRegion | 17077 | 58 | — | 0260-volume.js |
| signChanges | 17136 | 9 | — | 0260-volume.js |
| polar | 17145 | 1 | — | 0260-volume.js |
| regionExpr | 17148 | 6 | — | 0260-volume.js |
| regionNumeric | 17156 | 10 | — | 0260-volume.js |
| regionDigits | 17167 | 1 | — | 0260-volume.js |
| regionExact | 17173 | 1 | — | 0260-volume.js |
| regionIntegral | 17176 | 9 | — | 0260-volume.js |
| aboutValue | 17186 | 1 | — | 0260-volume.js |
| computeVolume | 17189 | 32 | — | 0260-volume.js |
| encOffer | 17224 | 9 | — | 0260-volume.js |
| computeSurface | 17235 | 64 | — | 0260-volume.js |
| encD | 17322 | 1 | — | 0260-volume.js |
| encGrid | 17324 | 5 | — | 0260-volume.js |
| encParts | 17330 | 22 | — | 0260-volume.js |
| encEdge | 17354 | 14 | — | 0260-volume.js |
| nearSimples | 17369 | 12 | — | 0260-volume.js |
| nearSimple | 17381 | 1 | — | 0260-volume.js |
| shiftSq | 17383 | 1 | — | 0260-volume.js |
| encValues | 17385 | 1 | — | 0260-volume.js |
| encRound | 17387 | 39 | — | 0260-volume.js |
| encRect | 17428 | 33 | — | 0260-volume.js |
| encSum | 17463 | 28 | — | 0260-volume.js |
| encNumeric | 17493 | 6 | — | 0260-volume.js |
| encText | 17500 | 12 | — | 0260-volume.js |
| encExpr | 17514 | 13 | — | 0260-volume.js |
| encIntegral | 17529 | 20 | — | 0260-volume.js |
| encRegion | 17552 | 34 | — | 0260-volume.js |
| computeEnclosed | 17587 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17677 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17678 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17692 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17709 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17711 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17810 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17882 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17899 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17899 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17901 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17908 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17923 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17931 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17937 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17971 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17981 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17993 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18077 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18083 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18101 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18174 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18176 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18185 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18210 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18241 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18307 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18327 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18340 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18351 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18352 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18358 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18408 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18409 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18415 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18439 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18448 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18479 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18486 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18489 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18496 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18514 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18518 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18541 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18548 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18553 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18554 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18734 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18747 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18797 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18805 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18821 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18855 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18873 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18874 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18881 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18887 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18899 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18904 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18919 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18938 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18959 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19009 | 10 | — | 0290-3d-plot-1.js |
| labText | 19020 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19023 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19024 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19035 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19050 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19055 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19074 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19089 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19118 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19120 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19122 | 1 | — | 0290-3d-plot-1.js |
| digits | 19124 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19134 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19138 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19145 | 29 | — | 0290-3d-plot-1.js |
| digText | 19175 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19184 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19186 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19188 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19192 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19204 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19284 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19293 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19309 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19316 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19485 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19512 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19541 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19562 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19574 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19587 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19600 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19660 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19663 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19692 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19770 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19801 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19843 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19889 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19896 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19902 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19911 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19916 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19922 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19923 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19924 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19928 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19929 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19930 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19938 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19990 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20014 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20071 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20101 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20132 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20156 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20163 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20218 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20225 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20436 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20455 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20498 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20501 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20502 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20504 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20508 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20514 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20629 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20677 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20697 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20832 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20845 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20902 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21023 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21188 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21231 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21431 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21452 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21454 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21465 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21484 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21515 | 1 | — | 0310-3d-plot-3.js |
| pp | 21517 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21520 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21527 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21537 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21544 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21582 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21622 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21630 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21637 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21667 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21669 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21676 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21693 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21707 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21782 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21897 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21967 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21996 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22049 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22074 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22133 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22145 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22397 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22401 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23184 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23197 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23218 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23249 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23469 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23470 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23472 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23481 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23482 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23484 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23487 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23488 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23494 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23505 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23506 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23519 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23552 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23564 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23584 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23607 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23631 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23652 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23667 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23687 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23712 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23722 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23745 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23774 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24298 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24304 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24306 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24325 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24383 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24387 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24393 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24401 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24413 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24615 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24618 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24621 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24622 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24623 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24649 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24656 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24668 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24677 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24697 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24720 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24726 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24730 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24749 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24787 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24831 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24865 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24867 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24868 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24874 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24876 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24888 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24901 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24913 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24924 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24943 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24956 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24978 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24985 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24997 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25002 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25047 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25075 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25090 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25127 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25195 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25406 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25431 | 14 | — | 0380-user-definitions.js |
| noteNames | 25446 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25462 | 26 | — | 0380-user-definitions.js |
| renameDef | 25492 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25501 | 1 | — | 0380-user-definitions.js |
| openDefs | 25502 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25649 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25657 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25676 | 9 | — | 0390-exchange-rates.js |
| openRates | 25685 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25719 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25729 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25730 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25739 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25750 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25760 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25804 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25824 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25835 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25848 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25861 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25862 | 28 | — | 0400-history-search-selection.js |
| selKey | 25895 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25896 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25920 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25945 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25953 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25981 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25989 | 12 | — | 0400-history-search-selection.js |
| selMore | 26001 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26074 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26079 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26091 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26092 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26108 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26117 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26142 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26167 | 12 | — | 0410-memory-keys.js |
| showMemory | 26179 | 6 | — | 0410-memory-keys.js |
| memOp | 26191 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26208 | 3 | — | 0410-memory-keys.js |
| memAdd | 26211 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26261 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26278 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26288 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26294 | 5 | — | 0420-what-is-new.js |
| closeNews | 26301 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26302 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26347 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26370 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26371 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26374 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26385 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26387 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26416 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26426 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26431 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26440 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26490 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26492 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26508 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26517 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26526 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26544 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26566 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26584 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26593 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26610 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26613 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26619 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26628 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26638 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26649 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26672 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26693 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26694 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26708 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26714 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26720 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26735 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26839 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26846 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26874 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26880 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26889 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26896 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26905 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26910 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26915 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26916 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26917 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26926 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26931 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26942 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26949 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26973 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26976 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26993 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27024 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27031 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27034 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27037 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27041 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27052 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27071 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27286 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27304 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27306 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27314 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27317 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27326 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27333 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27340 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27368 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27369 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27373 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27385 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27399 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27461 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27494 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27583 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27596 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27629 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27692 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27694 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27730 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27737 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27739 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27740 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27743 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27745 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27747 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27748 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27751 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27755 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27755 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27757 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27758 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27759 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27763 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27776 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27782 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27785 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27786 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27790 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27851 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27861 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27871 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27974 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28049 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28099 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28172 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28212 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28217 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28223 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28281 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28290 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28310 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28314 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28317 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28318 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28364 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28379 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28383 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28389 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28395 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28441 | 1 | — | 0450-conversion.js |
| fuelFrom | 28442 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28445 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28464 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28466 | 5 | — | 0460-statistics-1.js |
| statNum | 28472 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28487 | 5 | — | 0460-statistics-1.js |
| statVal | 28496 | 4 | — | 0460-statistics-1.js |
| statPlain | 28508 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28519 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28531 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28543 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28556 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28563 | 4 | — | 0460-statistics-1.js |
| statMedian | 28573 | 1 | — | 0460-statistics-1.js |
| statSum | 28577 | 5 | — | 0460-statistics-1.js |
| statOne | 28583 | 17 | — | 0460-statistics-1.js |
| allSame | 28603 | 1 | — | 0460-statistics-1.js |
| statLine | 28606 | 17 | — | 0460-statistics-1.js |
| statR2 | 28625 | 10 | — | 0460-statistics-1.js |
| statModels | 28636 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28755 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28765 | 14 | — | 0460-statistics-1.js |
| slipKey | 28807 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28809 | 155 | — | 0460-statistics-1.js |
| importDecode | 28979 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28996 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29017 | 7 | — | 0460-statistics-1.js |
| importParse | 29025 | 33 | — | 0460-statistics-1.js |
| importFailText | 29058 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29069 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29084 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29159 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29183 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29189 | 2 | — | 0460-statistics-1.js |
| noteWord | 29192 | 1 | — | 0460-statistics-1.js |
| noteUses | 29194 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29208 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29871 | 9 | — | 0460-statistics-1.js |
| DISTS | 29881 | 7 | — | 0460-statistics-1.js |
| distCheck | 29890 | 7 | — | 0460-statistics-1.js |
| distPdf | 29898 | 14 | — | 0460-statistics-1.js |
| distMoments | 29933 | 7 | — | 0470-statistics-2.js |
| distRange | 29940 | 8 | — | 0470-statistics-2.js |
| distExpr | 29954 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29971 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30014 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30042 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30058 | 8 | — | 0470-statistics-2.js |
| tickNum | 30066 | 1 | — | 0470-statistics-2.js |
| binStep | 30070 | 10 | — | 0470-statistics-2.js |
| statPoly | 30081 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30102 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30104 | 1 | — | 0470-statistics-2.js |
| statsNow | 30110 | 1 | — | 0470-statistics-2.js |
| statsWith | 30117 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30129 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30152 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30166 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30903 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31268 | 1 | — | 0480-tools-1.js |
| toolMatches | 31269 | 6 | — | 0480-tools-1.js |
| toolTexts | 31280 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31293 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31302 | 4 | — | 0480-tools-1.js |
| toolMoment | 31311 | 1 | — | 0480-tools-1.js |
| toolCopy | 31312 | 1 | — | 0480-tools-1.js |
| toolKeep | 31313 | 1 | — | 0480-tools-1.js |
| toolMemo | 31315 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31316 | 1 | — | 0480-tools-1.js |
| itApi | 31317 | 8 | — | 0480-tools-1.js |
| loadCAD | 31326 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31332 | 4 | — | 0480-tools-1.js |
| cadApi | 31336 | 12 | — | 0480-tools-1.js |
| openCAD | 31348 | 4 | — | 0480-tools-1.js |
| pickCad | 31354 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31379 | 8 | — | 0480-tools-1.js |
| cadArrived | 31387 | 26 | — | 0480-tools-1.js |
| loadAR | 31414 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31417 | 4 | — | 0480-tools-1.js |
| arApi | 31423 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31430 | 3 | — | 0480-tools-1.js |
| loadTech | 31436 | 4 | — | 0480-tools-1.js |
| jsonOf | 31440 | 1 | — | 0480-tools-1.js |
| techApi | 31441 | 23 | — | 0480-tools-1.js |
| openTech | 31464 | 3 | — | 0480-tools-1.js |
| addToolLine | 31469 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31483 | 1 | — | 0480-tools-1.js |
| itKindOf | 31488 | 15 | — | 0480-tools-1.js |
| itWork | 31503 | 4 | — | 0480-tools-1.js |
| itPreview | 31508 | 8 | — | 0480-tools-1.js |
| itCommit | 31517 | 8 | — | 0480-tools-1.js |
| updateItBand | 31528 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31544 | 3 | — | 0480-tools-1.js |
| useTool | 31547 | 11 | — | 0480-tools-1.js |
| toolRow | 31558 | 5 | — | 0480-tools-1.js |
| openTools | 31563 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31606 | 2 | — | 0480-tools-1.js |
| PV | 31609 | 23 | — | 0480-tools-1.js |
| PHYS | 31634 | 144 | — | 0480-tools-1.js |
| sigDigits | 31779 | 8 | — | 0480-tools-1.js |
| sigRound | 31789 | 13 | — | 0480-tools-1.js |
| unitShow | 31803 | 1 | — | 0480-tools-1.js |
| supNum | 31804 | 1 | — | 0480-tools-1.js |
| unitDim | 31807 | 8 | — | 0480-tools-1.js |
| physValue | 31817 | 11 | — | 0480-tools-1.js |
| physParse | 31829 | 6 | — | 0480-tools-1.js |
| physSolve | 31836 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31876 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32075 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32076 | 1 | — | 0480-tools-1.js |
| prRng | 32079 | 5 | — | 0480-tools-1.js |
| prGcd | 32084 | 1 | — | 0480-tools-1.js |
| prQ | 32085 | 1 | — | 0480-tools-1.js |
| prQtext | 32086 | 1 | — | 0480-tools-1.js |
| prPoly | 32089 | 9 | — | 0480-tools-1.js |
| prMake | 32099 | 75 | — | 0480-tools-1.js |
| prSteps | 32175 | 1 | — | 0480-tools-1.js |
| prAsk | 32176 | 6 | — | 0480-tools-1.js |
| prAnswer | 32183 | 8 | — | 0480-tools-1.js |
| prParts | 32192 | 7 | — | 0480-tools-1.js |
| prJudge | 32200 | 23 | — | 0480-tools-1.js |
| prHint | 32224 | 11 | — | 0480-tools-1.js |
| prRedo | 32235 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32236 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32237 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32241 | 2 | — | 0480-tools-1.js |
| prIsIT | 32243 | 1 | — | 0480-tools-1.js |
| prSub | 32244 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32245 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32246 | 76 | — | 0480-tools-1.js |
| prAskIT | 32322 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32348 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32360 | 18 | — | 0480-tools-1.js |
| prHintIT | 32379 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32407 | 32 | — | 0480-tools-1.js |
| itGoName | 32555 | 6 | — | 0490-tools-2.js |
| itGo | 32561 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32566 | 23 | — | 0490-tools-2.js |
| openITIndex | 32589 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32603 | 13 | — | 0490-tools-2.js |
| prPrint | 32616 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32626 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32736 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32820 | 1 | — | 0490-tools-2.js |
| cardOf | 32829 | 1 | — | 0490-tools-2.js |
| levelName | 32830 | 1 | — | 0490-tools-2.js |
| openLearn | 32831 | 30 | — | 0490-tools-2.js |
| cardGraph | 32862 | 34 | — | 0490-tools-2.js |
| cardExample | 32899 | 18 | — | 0490-tools-2.js |
| cardSection | 32917 | 1 | — | 0490-tools-2.js |
| symLearned | 32934 | 1 | — | 0490-tools-2.js |
| symDictInto | 32935 | 26 | — | 0490-tools-2.js |
| symExample | 32963 | 5 | — | 0490-tools-2.js |
| symSlider | 32969 | 25 | — | 0490-tools-2.js |
| openSymCard | 32995 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33022 | 33 | — | 0490-tools-2.js |
| openCard | 33056 | 34 | — | 0490-tools-2.js |
| autoArgs | 33091 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33101 | 27 | — | 0490-tools-2.js |
| keyWhere | 33132 | 8 | — | 0490-tools-2.js |
| howShown | 33140 | 1 | — | 0490-tools-2.js |
| howGo | 33141 | 1 | — | 0490-tools-2.js |
| howRow | 33142 | 9 | — | 0490-tools-2.js |
| cardForLine | 33152 | 24 | — | 0490-tools-2.js |
| cardKeys | 33177 | 1 | — | 0490-tools-2.js |
| cardHow | 33182 | 7 | — | 0490-tools-2.js |
| lsE | 33190 | 1 | — | 0490-tools-2.js |
| lsS | 33191 | 1 | — | 0490-tools-2.js |
| lessonFill | 33202 | 10 | — | 0490-tools-2.js |
| prHow | 33213 | 1 | — | 0490-tools-2.js |
| unitSheet | 33216 | 10 | — | 0490-tools-2.js |
| newestLine | 33229 | 1 | — | 0490-tools-2.js |
| openToolId | 33230 | 1 | — | 0490-tools-2.js |
| open3dTry | 33231 | 7 | — | 0490-tools-2.js |
| needLine | 33238 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33239 | 36 | — | 0490-tools-2.js |
| openAppCard | 33275 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33294 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33299 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33307 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33319 | 8 | — | 0500-lists.js |
| openLists | 33327 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33337 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33396 | 2 | — | 0510-result-actions.js |
| copyActs | 33398 | 1 | — | 0510-result-actions.js |
| valueSheet | 33399 | 6 | — | 0510-result-actions.js |
| resultSheet | 33407 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33421 | 7 | — | 0510-result-actions.js |
| keepResult | 33433 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33600 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33802 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33838 | 10 | — | 0520-settings.js |
| fitBar | 33854 | 8 | — | 0520-settings.js |
| fitEntry | 33872 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33888 | 10 | — | 0520-settings.js |
| precisionSheet | 33899 | 14 | — | 0520-settings.js |
| cycle | 33913 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33939 | 5 | — | 0530-about.js |
| shareApp | 33945 | 6 | — | 0530-about.js |
| sendFeedback | 33953 | 9 | — | 0530-about.js |
| openAbout | 33962 | 51 | — | 0530-about.js |
| loadLicenses | 34014 | 10 | — | 0530-about.js |
| openLicenses | 34024 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34054 | 1 | — | 0540-pro.js |
| proPrompt | 34060 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34097 | 5 | — | 0540-pro.js |
| openTerms | 34105 | 1 | — | 0540-pro.js |
| cautionLine | 34111 | 4 | — | 0540-pro.js |
| joinSentences | 34116 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34121 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34133 | 1 | — | 0540-pro.js |
| PRO_LINE | 34135 | 24 | — | 0540-pro.js |
| PRO_INFO | 34160 | 32 | — | 0540-pro.js |
| proFeatures | 34196 | 7 | — | 0540-pro.js |
| proIco | 34226 | 6 | — | 0540-pro.js |
| freeFeatures | 34233 | 6 | — | 0540-pro.js |
| openPro | 34239 | 7 | — | 0540-pro.js |
| proStrip | 34250 | 18 | — | 0540-pro.js |
| fillPro | 34268 | 78 | — | 0540-pro.js |
| buyPro | 34346 | 4 | — | 0540-pro.js |
| restorePro | 34350 | 5 | — | 0540-pro.js |
| proChanged | 34356 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34372 | 30 | — | 0550-export.js |
| plainNumber | 34407 | 4 | — | 0550-export.js |
| clearHistImport | 34419 | 4 | histImport | 0550-export.js |
| importHistory | 34423 | 6 | histImport | 0550-export.js |
| csvContext | 34444 | 6 | — | 0550-export.js |
| readContext | 34450 | 13 | — | 0550-export.js |
| mapSnapshot | 34463 | 1 | — | 0550-export.js |
| fitFormOk | 34468 | 1 | — | 0550-export.js |
| histArith | 34474 | 28 | — | 0550-export.js |
| histValueOk | 34502 | 1 | — | 0550-export.js |
| histDec | 34510 | 1 | — | 0550-export.js |
| histKindCell | 34518 | 1 | — | 0550-export.js |
| histValueCell | 34525 | 1 | — | 0550-export.js |
| histSolFits | 34528 | 9 | — | 0550-export.js |
| histValueFits | 34540 | 21 | — | 0550-export.js |
| histToolFromFile | 34565 | 15 | — | 0550-export.js |
| histKeyExpr | 34581 | 1 | — | 0550-export.js |
| histFromComma | 34583 | 7 | — | 0550-export.js |
| histFromFile | 34594 | 6 | — | 0550-export.js |
| histExprFromFile | 34603 | 4 | — | 0550-export.js |
| histMinute | 34609 | 1 | — | 0550-export.js |
| histFileSame | 34622 | 23 | — | 0550-export.js |
| histAnswerKey | 34648 | 6 | — | 0550-export.js |
| histSameLine | 34657 | 2 | — | 0550-export.js |
| renumberRead | 34663 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34678 | 6 | — | 0550-export.js |
| parseHistoryFile | 34685 | 91 | — | 0550-export.js |
| histCsvKey | 34801 | 1 | — | 0550-export.js |
| readHistoryFile | 34810 | 85 | histPinned | 0550-export.js |
| historyFileText | 34899 | 1 | — | 0550-export.js |
| exportHistory | 34902 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34933 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34938 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34946 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34956 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34962 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34971 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34989 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35019 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35042 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35049 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35084 | 7 | — | 0570-back-pause.js |
| resetKeys | 35095 | 5 | — | 0570-back-pause.js |
| resetSheet | 35100 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35125 | 12 | — | 0570-back-pause.js |
| undoReady | 35139 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35143 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35145 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35148 | 7 | — | 0570-back-pause.js |
| resetAll | 35155 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35185 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35191 | 10 | — | 0570-back-pause.js |
| resetUndo | 35201 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35261 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35270 | 4 | — | 0570-back-pause.js |
| plainObj | 35274 | 1 | — | 0570-back-pause.js |
| keptInner | 35276 | 1 | — | 0570-back-pause.js |
| nameOk | 35278 | 1 | — | 0570-back-pause.js |
| textOk | 35279 | 1 | — | 0570-back-pause.js |
| defVarOk | 35280 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35281 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35284 | 2 | — | 0570-back-pause.js |
| backupValue | 35287 | 56 | — | 0570-back-pause.js |
| backupCheck | 35346 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35395 | 4 | — | 0570-back-pause.js |
| utf8Size | 35420 | 10 | — | 0570-back-pause.js |
| megabytes | 35430 | 1 | — | 0570-back-pause.js |
| groupedInt | 35431 | 1 | — | 0570-back-pause.js |
| backupOver | 35433 | 35 | — | 0570-back-pause.js |
| backupData | 35469 | 24 | — | 0570-back-pause.js |
| backupExport | 35493 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35530 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35544 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35562 | 13 | — | 0570-back-pause.js |
| backupArrived | 35576 | 7 | — | 0570-back-pause.js |
| backupSheet | 35584 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35614 | 12 | — | 0570-back-pause.js |
| backupApply | 35626 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35674 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35675 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35708 | 3 | — | 0580-boot.js |
| activeSkin | 35711 | 1 | — | 0580-boot.js |
| skinFace | 35713 | 6 | — | 0580-boot.js |
| openSettingAt | 35720 | 8 | — | 0580-boot.js |
| openThemes | 35729 | 5 | — | 0580-boot.js |
| closeSkinTip | 35739 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35740 | 21 | skinTip | 0580-boot.js |
| tellBars | 35764 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35774 | 7 | — | 0580-boot.js |
| addKeyHint | 35782 | 4 | — | 0580-boot.js |
| syncKeyHints | 35786 | 6 | — | 0580-boot.js |
| fitKeyHints | 35794 | 13 | — | 0580-boot.js |
| applyTheme | 35808 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35839 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35863 | 20 | — | 0580-boot.js |
| chooseLanguage | 35886 | 5 | — | 0580-boot.js |
| langAutoLabel | 35892 | 5 | — | 0580-boot.js |
| langAutoNote | 35897 | 1 | — | 0580-boot.js |
| setLanguage | 35898 | 25 | — | 0580-boot.js |
| boot | 35947 | 28 | — | 0580-boot.js |
| startupMark | 35980 | 8 | — | 0580-boot.js |
| startEngine | 35988 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
