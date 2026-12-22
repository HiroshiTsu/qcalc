# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,055、ページの関数の一番上の関数 1,575、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22411 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30181 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29219 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23784 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22155 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5077 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27081 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25205 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15978 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33614 | 202 | settings | 0520-settings.js |
| openPlot | 13147 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21241 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24423 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31890 | 191 | tools | 0480-tools-1.js |
| openWhole | 8690 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18564 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20235 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19326 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16201 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21033 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30918 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28819 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10962 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25512 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31648 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16766 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15723 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15478 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13824 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20707 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11124 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27311 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10426 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25685 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7844 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25813 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29092 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 45 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12004 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35683 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5054 | 3 | 2 | commit, commitWork |
| stopping | 5054 | 3 | 2 | commit, commitWork |
| skinTip | 35748 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5054 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11464 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12004 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34430 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3085 | 11 | 1 | startEngine |
| ansNos | 1416 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2067 | 6 | 1 | foldKeys |
| dualKeys | 2023 | 5 | 1 | applyDualKeys |
| histTouching | 1550 | 4 | 1 | histTouchEnd |
| rpnKeys | 1976 | 4 | 1 | buildKeypad |
| digitsSeen | 26526 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33943 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2195 | 2 | 1 | progBand |
| previewTimer | 3085 | 2 | 1 | exprChanged |
| busyTimer | 5054 | 2 | 1 | commitWork |
| flashTimer | 5348 | 2 | 1 | flashRecorded |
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
| mathSource | 865 | 13 | — | 0050-number-format.js |
| commaMath | 879 | 17 | — | 0050-number-format.js |
| decSign | 897 | 1 | — | 0050-number-format.js |
| digitSpaces | 909 | 21 | — | 0050-number-format.js |
| groupedRun | 933 | 11 | — | 0050-number-format.js |
| formatProblem | 945 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 987 | 8 | — | 0060-pro.js |
| proOffered | 995 | 1 | — | 0060-pro.js |
| hasPro | 996 | 1 | — | 0060-pro.js |
| proGate | 1067 | 6 | — | 0060-pro.js |
| maxPrecision | 1073 | 1 | — | 0060-pro.js |
| try3dLeft | 1083 | 4 | — | 0060-pro.js |
| can3d | 1087 | 1 | — | 0060-pro.js |
| may3d | 1089 | 1 | — | 0060-pro.js |
| open3dOk | 1091 | 6 | — | 0060-pro.js |
| startTry3d | 1097 | 6 | — | 0060-pro.js |
| endTry3d | 1104 | 7 | — | 0060-pro.js |
| showTry3d | 1111 | 1 | — | 0060-pro.js |
| trycadLeft | 1116 | 1 | — | 0060-pro.js |
| trycadMark | 1120 | 1 | — | 0060-pro.js |
| trycadWasOn | 1121 | 1 | — | 0060-pro.js |
| cadOk | 1122 | 12 | — | 0060-pro.js |
| endTrycad | 1134 | 6 | — | 0060-pro.js |
| left3d | 1142 | 6 | — | 0060-pro.js |
| reviewApi | 1172 | 4 | — | 0060-pro.js |
| reviewRec | 1176 | 1 | — | 0060-pro.js |
| installTime | 1184 | 6 | — | 0060-pro.js |
| reviewWhy | 1191 | 22 | — | 0060-pro.js |
| reviewMoment | 1214 | 6 | — | 0060-pro.js |
| askReview | 1220 | 6 | — | 0060-pro.js |
| reviewNote | 1226 | 1 | — | 0060-pro.js |
| noteUse | 1232 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1237 | 9 | — | 0060-pro.js |
| reviewDone | 1247 | 7 | — | 0060-pro.js |
| decimalsOnly | 1261 | 1 | — | 0060-pro.js |
| optsFor | 1262 | 4 | — | 0060-pro.js |
| addNotes | 1269 | 4 | — | 0060-pro.js |
| exactBeside | 1276 | 4 | — | 0060-pro.js |
| plainerForms | 1280 | 16 | — | 0060-pro.js |
| engineOpts | 1296 | 7 | — | 0060-pro.js |
| timeLimit | 1306 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1324 | 14 | — | 0070-history.js |
| histLineCheck | 1364 | 16 | — | 0070-history.js |
| validAnsNo | 1380 | 1 | — | 0070-history.js |
| histNoOf | 1398 | 1 | — | 0070-history.js |
| numberLines | 1401 | 6 | histNo | 0070-history.js |
| ansSkip | 1415 | 1 | — | 0070-history.js |
| setAnsNos | 1424 | 4 | ansNos | 0070-history.js |
| ansOf | 1430 | 13 | — | 0070-history.js |
| ansFollowHistory | 1445 | 12 | — | 0070-history.js |
| ansNowIndex | 1458 | 6 | — | 0070-history.js |
| toAsk | 1479 | 1 | — | 0070-history.js |
| askUses | 1480 | 16 | — | 0070-history.js |
| saveHistoryNow | 1497 | 1 | — | 0070-history.js |
| trimHistory | 1500 | 6 | — | 0070-history.js |
| clip | 1512 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1561 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1567 | 1 | — | 0080-elements-1.js |
| histUser | 1568 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1569 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1595 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1610 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1621 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1643 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1649 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1668 | 1 | — | 0080-elements-1.js |
| pinchApply | 1671 | 9 | — | 0080-elements-1.js |
| freezeLong | 1684 | 9 | — | 0080-elements-1.js |
| thawLong | 1693 | 1 | — | 0080-elements-1.js |
| bindPinch | 1694 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1804 | 1 | — | 0080-elements-1.js |
| makeKey | 1843 | 44 | — | 0080-elements-1.js |
| bindPress | 1890 | 26 | — | 0080-elements-1.js |
| openVarPop | 1919 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1933 | 1 | — | 0080-elements-1.js |
| symPage | 1937 | 22 | — | 0080-elements-1.js |
| symFields | 1960 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1977 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2025 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2048 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2049 | 12 | — | 0080-elements-1.js |
| foldKeys | 2068 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2084 | 35 | — | 0080-elements-1.js |
| setPage | 2119 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2132 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2145 | 9 | — | 0080-elements-1.js |
| progOn | 2165 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2166 | 4 | — | 0080-elements-1.js |
| progType | 2171 | 7 | — | 0080-elements-1.js |
| progInt | 2179 | 5 | — | 0080-elements-1.js |
| progParts | 2184 | 11 | — | 0080-elements-1.js |
| progBand | 2196 | 10 | progEl | 0080-elements-1.js |
| progSave | 2206 | 1 | — | 0080-elements-1.js |
| rpnClean | 2222 | 9 | — | 0080-elements-1.js |
| rpnItem | 2232 | 8 | — | 0080-elements-1.js |
| rpnLine | 2241 | 1 | — | 0080-elements-1.js |
| rpnFill | 2243 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2250 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2257 | 1 | — | 0080-elements-1.js |
| rpnSave | 2259 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2260 | 1 | — | 0080-elements-1.js |
| rpnKey | 2264 | 7 | — | 0080-elements-1.js |
| rpnArg | 2274 | 14 | — | 0080-elements-1.js |
| rpnWork | 2291 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2301 | 1 | — | 0080-elements-1.js |
| rpnTake | 2302 | 15 | — | 0080-elements-1.js |
| rpnOp | 2317 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2342 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2353 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2364 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2370 | 7 | — | 0080-elements-1.js |
| rpnShown | 2381 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2394 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2425 | 6 | — | 0080-elements-1.js |
| progRefresh | 2432 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2437 | 37 | — | 0080-elements-1.js |
| offerUndo | 2483 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2488 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2506 | 8 | — | 0080-elements-1.js |
| tgt | 2518 | 1 | — | 0080-elements-1.js |
| targetChanged | 2519 | 1 | — | 0080-elements-1.js |
| boxSelected | 2521 | 1 | — | 0080-elements-1.js |
| insert | 2522 | 32 | — | 0080-elements-1.js |
| naturalKey | 2559 | 17 | — | 0080-elements-1.js |
| naturalMove | 2578 | 11 | — | 0080-elements-1.js |
| mlOn | 2596 | 1 | — | 0080-elements-1.js |
| mlLoad | 2597 | 10 | — | 0080-elements-1.js |
| mlSetup | 2608 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2637 | 1 | — | 0080-elements-1.js |
| mlFromField | 2640 | 12 | — | 0080-elements-1.js |
| mlChanged | 2653 | 12 | — | 0080-elements-1.js |
| mlTidy | 2668 | 5 | — | 0080-elements-1.js |
| mlWords | 2674 | 5 | — | 0080-elements-1.js |
| mlTeX | 2684 | 15 | — | 0080-elements-1.js |
| mlInsert | 2700 | 11 | — | 0080-elements-1.js |
| mlAction | 2712 | 9 | — | 0080-elements-1.js |
| action | 2721 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2811 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2929 | 14 | — | 0080-elements-1.js |
| autosize | 2943 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2965 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2972 | 15 | — | 0080-elements-1.js |
| revealX | 2987 | 15 | — | 0080-elements-1.js |
| focusExpr | 3002 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3020 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3052 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3068 | 7 | — | 0090-elements-2.js |
| normalizeField | 3075 | 7 | — | 0090-elements-2.js |
| noteField | 3092 | 9 | — | 0090-elements-2.js |
| stepField | 3101 | 13 | — | 0090-elements-2.js |
| syncTyping | 3116 | 1 | — | 0090-elements-2.js |
| exprChanged | 3117 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3138 | 1 | — | 0090-elements-2.js |
| updateMathView | 3142 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3172 | 8 | — | 0090-elements-2.js |
| mathMarks | 3183 | 9 | — | 0090-elements-2.js |
| naturalSource | 3195 | 8 | — | 0090-elements-2.js |
| revealAt | 3203 | 10 | — | 0090-elements-2.js |
| revealIn | 3214 | 5 | — | 0090-elements-2.js |
| inputNotes | 3251 | 84 | — | 0090-elements-2.js |
| withNotes | 3336 | 10 | — | 0090-elements-2.js |
| previewFor | 3348 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3374 | 9 | — | 0090-elements-2.js |
| runPreview | 3383 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3418 | 16 | — | 0090-elements-2.js |
| shownText | 3435 | 6 | — | 0090-elements-2.js |
| displayResult | 3441 | 6 | — | 0090-elements-2.js |
| copyResultText | 3449 | 5 | — | 0090-elements-2.js |
| latexOf | 3457 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3491 | 20 | — | 0090-elements-2.js |
| ungroupText | 3513 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3519 | 4 | — | 0090-elements-2.js |
| resultText | 3523 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3534 | 40 | — | 0090-elements-2.js |
| supText | 3587 | 1 | — | 0090-elements-2.js |
| topApprox | 3589 | 13 | — | 0090-elements-2.js |
| resultLines | 3603 | 7 | — | 0090-elements-2.js |
| hasUnits | 3611 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3616 | 7 | — | 0090-elements-2.js |
| numberNodes | 3626 | 41 | — | 0090-elements-2.js |
| plainInto | 3668 | 13 | — | 0090-elements-2.js |
| groupText | 3687 | 14 | — | 0090-elements-2.js |
| mathWords | 3705 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3769 | 8 | — | 0090-elements-2.js |
| mjLoad | 3783 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3803 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3840 | 7 | — | 0090-elements-2.js |
| showResult | 3847 | 20 | — | 0090-elements-2.js |
| fitLines | 3869 | 27 | — | 0090-elements-2.js |
| mathResult | 3902 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4042 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4043 | 6 | — | 0090-elements-2.js |
| endsOpen | 4050 | 1 | — | 0090-elements-2.js |
| localMessage | 4051 | 13 | — | 0090-elements-2.js |
| sayable | 4072 | 1 | — | 0090-elements-2.js |
| POLE | 4073 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4074 | 1 | — | 0090-elements-2.js |
| typedCall | 4076 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4087 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4100 | 1 | — | 0100-giac-1.js |
| casKind | 4101 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4120 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4132 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4142 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4152 | 10 | — | 0100-giac-1.js |
| casHint | 4163 | 13 | — | 0100-giac-1.js |
| casLoad | 4179 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4183 | 9 | — | 0100-giac-1.js |
| casFailText | 4194 | 1 | — | 0100-giac-1.js |
| casPlain | 4201 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4202 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4207 | 6 | — | 0100-giac-1.js |
| casSame | 4215 | 5 | — | 0100-giac-1.js |
| casNum | 4236 | 6 | — | 0100-giac-1.js |
| casClose | 4244 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4249 | 1 | — | 0100-giac-1.js |
| listOf | 4250 | 1 | — | 0100-giac-1.js |
| casCheck | 4251 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4359 | 5 | — | 0100-giac-1.js |
| casDefinite | 4369 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4421 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4453 | 23 | — | 0100-giac-1.js |
| topSplit | 4477 | 9 | — | 0100-giac-1.js |
| casAngled | 4492 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4498 | 12 | — | 0100-giac-1.js |
| casTry | 4510 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4645 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4664 | 65 | — | 0100-giac-1.js |
| topArgs | 4730 | 10 | — | 0100-giac-1.js |
| engineForm | 4744 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4745 | 77 | — | 0100-giac-1.js |
| exactAgain | 4833 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4844 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4881 | 15 | — | 0100-giac-1.js |
| quantityName | 4896 | 1 | — | 0100-giac-1.js |
| dimText | 4898 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4910 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4915 | 25 | — | 0100-giac-1.js |
| showPreview | 4948 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4960 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4961 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4962 | 36 | — | 0100-giac-1.js |
| inchHint | 5001 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5012 | 1 | — | 0100-giac-1.js |
| symbolNote | 5015 | 20 | — | 0100-giac-1.js |
| inchNote | 5035 | 11 | — | 0100-giac-1.js |
| cutMessage | 5047 | 6 | — | 0100-giac-1.js |
| commit | 5065 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5077 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5342 | 1 | — | 0100-giac-1.js |
| keptStale | 5343 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5345 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5349 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5356 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5400 | 19 | — | 0100-giac-1.js |
| releaseKept | 5421 | 31 | kept | 0100-giac-1.js |
| keptCut | 5457 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5505 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5528 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5538 | 16 | — | 0100-giac-1.js |
| definitionMade | 5554 | 27 | — | 0100-giac-1.js |
| setInput | 5581 | 8 | — | 0100-giac-1.js |
| hasAns | 5595 | 1 | — | 0110-giac-2.js |
| ansResolved | 5596 | 13 | — | 0110-giac-2.js |
| ansAgain | 5614 | 22 | ansLater | 0110-giac-2.js |
| announce | 5659 | 7 | — | 0110-giac-2.js |
| formBoxes | 5692 | 1 | — | 0110-giac-2.js |
| cfRow | 5694 | 1 | — | 0110-giac-2.js |
| cfCol | 5695 | 1 | — | 0110-giac-2.js |
| cfOp | 5696 | 1 | — | 0110-giac-2.js |
| cfBig | 5697 | 1 | — | 0110-giac-2.js |
| cfT | 5698 | 1 | — | 0110-giac-2.js |
| cfLbl | 5699 | 1 | — | 0110-giac-2.js |
| textWidth | 5799 | 1 | — | 0110-giac-2.js |
| cfTeX | 5801 | 1 | — | 0110-giac-2.js |
| renderTeX | 5802 | 4 | — | 0110-giac-2.js |
| scanBox | 5810 | 11 | — | 0110-giac-2.js |
| boxText | 5822 | 5 | — | 0110-giac-2.js |
| isName | 5827 | 1 | — | 0110-giac-2.js |
| asUnknown | 5830 | 5 | — | 0110-giac-2.js |
| formUnknown | 5838 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5840 | 9 | — | 0110-giac-2.js |
| formVar | 5850 | 5 | — | 0110-giac-2.js |
| formValue | 5855 | 10 | — | 0110-giac-2.js |
| eqNames | 5866 | 4 | — | 0110-giac-2.js |
| countEq | 5870 | 1 | — | 0110-giac-2.js |
| formProblems | 5872 | 36 | — | 0110-giac-2.js |
| formMissing | 5909 | 9 | — | 0110-giac-2.js |
| openForm | 5919 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6040 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6102 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6126 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6176 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6180 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6215 | 7 | — | 0110-giac-2.js |
| showCellPos | 6222 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6227 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6255 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6265 | 1 | — | 0110-giac-2.js |
| buildEquations | 6266 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6300 | 2 | — | 0110-giac-2.js |
| removeEquation | 6302 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6313 | 6 | — | 0110-giac-2.js |
| eqSide | 6320 | 5 | — | 0110-giac-2.js |
| solveExpr | 6325 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6339 | 4 | — | 0110-giac-2.js |
| closeForm | 6343 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6355 | 4 | — | 0110-giac-2.js |
| focusBox | 6362 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6371 | 11 | — | 0110-giac-2.js |
| formEnter | 6385 | 17 | — | 0110-giac-2.js |
| formChanged | 6402 | 63 | — | 0110-giac-2.js |
| revealResult | 6469 | 14 | — | 0110-giac-2.js |
| formInsert | 6484 | 17 | — | 0110-giac-2.js |
| formCalculate | 6501 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6534 | 8 | — | 0110-giac-2.js |
| formRestore | 6542 | 8 | — | 0110-giac-2.js |
| formRemember | 6551 | 19 | — | 0110-giac-2.js |
| keepDraft | 6573 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6578 | 5 | — | 0110-giac-2.js |
| formStep | 6584 | 14 | — | 0110-giac-2.js |
| formClear | 6598 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6609 | 23 | — | 0110-giac-2.js |
| matrixCells | 6633 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6643 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6656 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6673 | 11 | — | 0110-giac-2.js |
| pasteValue | 6686 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6694 | 10 | — | 0110-giac-2.js |
| pastedValues | 6705 | 12 | — | 0110-giac-2.js |
| pasteText | 6719 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6725 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6792 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6801 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6830 | 27 | — | 0110-giac-2.js |
| parseBlock | 6857 | 17 | — | 0110-giac-2.js |
| formPaste | 6874 | 42 | — | 0110-giac-2.js |
| splitTop | 6918 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6929 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6972 | 8 | — | 0110-giac-2.js |
| hasX | 6986 | 1 | — | 0110-giac-2.js |
| hasVar | 6987 | 1 | — | 0110-giac-2.js |
| r6 | 6988 | 1 | — | 0110-giac-2.js |
| eqVars | 6989 | 4 | — | 0110-giac-2.js |
| formGraphable | 6993 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7013 | 11 | — | 0110-giac-2.js |
| around | 7024 | 1 | — | 0110-giac-2.js |
| pairText | 7025 | 1 | — | 0110-giac-2.js |
| formGraph | 7026 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7110 | 11 | — | 0120-giac-3.js |
| plotSystem | 7122 | 15 | — | 0120-giac-3.js |
| matrixRows | 7148 | 15 | — | 0120-giac-3.js |
| graphRoute | 7163 | 32 | — | 0120-giac-3.js |
| graphOf | 7195 | 23 | — | 0120-giac-3.js |
| graphLabel | 7219 | 2 | — | 0120-giac-3.js |
| plottable | 7226 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7235 | 1 | — | 0120-giac-3.js |
| beforeClose | 7237 | 4 | — | 0120-giac-3.js |
| selectBox | 7243 | 17 | — | 0120-giac-3.js |
| firstPart | 7262 | 5 | — | 0120-giac-3.js |
| referenceParts | 7280 | 1 | — | 0120-giac-3.js |
| referenceText | 7281 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7282 | 1 | — | 0120-giac-3.js |
| lineRefs | 7284 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7285 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7307 | 16 | — | 0120-giac-3.js |
| rowValue | 7328 | 7 | — | 0120-giac-3.js |
| insertText | 7338 | 7 | — | 0120-giac-3.js |
| wrapValue | 7345 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7359 | 7 | — | 0120-giac-3.js |
| roundHowText | 7367 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7373 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7398 | 4 | — | 0120-giac-3.js |
| halfUlp | 7403 | 5 | — | 0120-giac-3.js |
| keptValue | 7415 | 7 | — | 0120-giac-3.js |
| applyUnc | 7424 | 10 | — | 0120-giac-3.js |
| settlePM | 7438 | 1 | — | 0120-giac-3.js |
| settleUnc | 7443 | 21 | — | 0120-giac-3.js |
| pmRight | 7482 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7483 | 1 | — | 0120-giac-3.js |
| lossKind | 7484 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7499 | 1 | — | 0120-giac-3.js |
| lossFound | 7502 | 17 | — | 0120-giac-3.js |
| settleLoss | 7521 | 31 | — | 0120-giac-3.js |
| lossPreview | 7554 | 6 | — | 0120-giac-3.js |
| decParts | 7562 | 6 | — | 0120-giac-3.js |
| sigDigits | 7569 | 1 | — | 0120-giac-3.js |
| roundSig | 7571 | 12 | — | 0120-giac-3.js |
| decAgree | 7584 | 7 | — | 0120-giac-3.js |
| curPrecision | 7592 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7596 | 1 | — | 0120-giac-3.js |
| ansBack | 7612 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7631 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7634 | 1 | — | 0120-giac-3.js |
| bigTried | 7635 | 1 | — | 0120-giac-3.js |
| hpGet | 7636 | 1 | — | 0120-giac-3.js |
| selUnc | 7640 | 5 | — | 0120-giac-3.js |
| lineUsable | 7646 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7648 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7652 | 5 | — | 0120-giac-3.js |
| refApprox | 7658 | 10 | — | 0120-giac-3.js |
| refineRefs | 7672 | 30 | — | 0120-giac-3.js |
| lineAgain | 7707 | 1 | — | 0120-giac-3.js |
| bigExact | 7708 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7750 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7762 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7768 | 4 | — | 0120-giac-3.js |
| insertResult | 7773 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7811 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7820 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7822 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7828 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7829 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7837 | 1 | — | 0120-giac-3.js |
| renderHistory | 7845 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7884 | 4 | — | 0120-giac-3.js |
| drawOlder | 7888 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7903 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7907 | 12 | — | 0120-giac-3.js |
| historyItem | 7920 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7983 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8009 | 16 | — | 0120-giac-3.js |
| oneItems | 8030 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8031 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8032 | 11 | — | 0120-giac-3.js |
| oneLines | 8043 | 14 | — | 0120-giac-3.js |
| edgeFade | 8059 | 6 | — | 0120-giac-3.js |
| fadeSel | 8069 | 1 | — | 0120-giac-3.js |
| fadesIn | 8070 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8083 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8092 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8118 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8169 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8170 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8178 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8212 | 89 | — | 0120-giac-3.js |
| functionOfX | 8304 | 8 | — | 0120-giac-3.js |
| outerParens | 8313 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8332 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8391 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8401 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8411 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8424 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8428 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8440 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8451 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8454 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8474 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8480 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8481 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8488 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8515 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8535 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8648 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8690 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8879 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8944 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8976 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8996 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10108 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10120 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10143 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10146 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10150 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10167 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10168 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10180 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10191 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10253 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10292 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10410 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10452 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10459 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10460 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10473 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10474 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10475 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10481 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10507 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10515 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10581 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10623 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10632 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10641 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10650 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10660 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10674 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10690 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10695 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10707 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10708 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10709 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10711 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10714 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10721 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10733 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10734 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10736 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10745 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10748 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10759 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10760 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10777 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10792 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10793 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10795 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10842 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10860 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10868 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10889 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10890 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10901 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10914 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10948 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10962 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11116 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11125 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11143 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11152 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11173 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11179 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11200 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11206 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11216 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11231 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11263 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11268 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11307 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11326 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11370 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11437 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11445 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11465 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11470 | 14 | — | 0160-examples.js |
| runStarter | 11484 | 6 | nextOpts | 0160-examples.js |
| useExample | 11634 | 5 | — | 0160-examples.js |
| openExamples | 11639 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11673 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11708 | 7 | — | 0170-catalogs.js |
| catName | 11752 | 1 | — | 0170-catalogs.js |
| openCatalog | 11871 | 73 | — | 0170-catalogs.js |
| catalogRow | 11944 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11977 | 11 | — | 0170-catalogs.js |
| useItem | 11988 | 5 | — | 0170-catalogs.js |
| unitText | 12030 | 5 | — | 0170-catalogs.js |
| loadSugData | 12035 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12042 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12070 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12086 | 15 | — | 0170-catalogs.js |
| unitsIn | 12103 | 14 | — | 0170-catalogs.js |
| unitNote | 12117 | 1 | — | 0170-catalogs.js |
| conversionChips | 12119 | 13 | — | 0170-catalogs.js |
| nameChips | 12134 | 40 | — | 0170-catalogs.js |
| unitCategory | 12175 | 4 | — | 0170-catalogs.js |
| showSuggest | 12179 | 11 | — | 0170-catalogs.js |
| applySuggest | 12191 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12212 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12254 | 62 | — | 0170-catalogs.js |
| argContext | 12321 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12339 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12375 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12403 | 1 | — | 0180-plot.js |
| topParts | 12405 | 12 | — | 0180-plot.js |
| topEquals | 12418 | 9 | — | 0180-plot.js |
| lineItems | 12430 | 28 | — | 0180-plot.js |
| equal2dKey | 12462 | 1 | — | 0180-plot.js |
| equal2dFor | 12463 | 9 | — | 0180-plot.js |
| plotItems | 12472 | 7 | — | 0180-plot.js |
| itemDefines | 12482 | 1 | — | 0180-plot.js |
| boxKind | 12496 | 1 | — | 0180-plot.js |
| tRange | 12498 | 1 | — | 0180-plot.js |
| sampleCurve | 12500 | 27 | — | 0180-plot.js |
| marchCells | 12529 | 48 | — | 0180-plot.js |
| gridAxis | 12577 | 1 | — | 0180-plot.js |
| computeImplicit | 12579 | 50 | — | 0180-plot.js |
| implicitWindow | 12630 | 8 | — | 0180-plot.js |
| shownExpr | 12641 | 1 | — | 0180-plot.js |
| setItems | 12642 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12682 | 1 | — | 0190-sliders.js |
| sliderLetters | 12684 | 13 | — | 0190-sliders.js |
| withSliders | 12698 | 4 | — | 0190-sliders.js |
| sliderOf | 12705 | 9 | — | 0190-sliders.js |
| sliderSet | 12714 | 5 | — | 0190-sliders.js |
| sliderNum | 12720 | 5 | — | 0190-sliders.js |
| sliderValues | 12725 | 5 | — | 0190-sliders.js |
| sliderShown | 12730 | 1 | — | 0190-sliders.js |
| sliderBox | 12733 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12859 | 22 | — | 0190-sliders.js |
| sliderGif | 12883 | 39 | — | 0190-sliders.js |
| frameWithBand | 12923 | 12 | — | 0190-sliders.js |
| closedCurve | 12937 | 6 | — | 0190-sliders.js |
| selfCrossings | 12949 | 35 | — | 0190-sliders.js |
| crossesItself | 12984 | 38 | — | 0190-sliders.js |
| overlapShare | 13025 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13061 | 1 | — | 0190-sliders.js |
| curveValue | 13062 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13076 | 23 | — | 0190-sliders.js |
| computeCurves | 13099 | 9 | — | 0190-sliders.js |
| curvesBox | 13109 | 8 | — | 0190-sliders.js |
| drawCurves | 13117 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13137 | 10 | — | 0190-sliders.js |
| openPlot | 13147 | 197 | — | 0190-sliders.js |
| openPlotWith | 13352 | 30 | — | 0190-sliders.js |
| askEngine | 13388 | 4 | — | 0190-sliders.js |
| numValue | 13396 | 4 | — | 0190-sliders.js |
| exactText | 13401 | 4 | — | 0190-sliders.js |
| applyPending | 13406 | 45 | — | 0190-sliders.js |
| compute | 13451 | 92 | — | 0190-sliders.js |
| autoView | 13543 | 50 | — | 0190-sliders.js |
| ctlRoom | 13594 | 4 | — | 0190-sliders.js |
| withoutRoom | 13599 | 5 | — | 0190-sliders.js |
| gifRoom | 13605 | 5 | — | 0190-sliders.js |
| niceStep | 13610 | 6 | — | 0190-sliders.js |
| engineNum | 13617 | 3 | — | 0190-sliders.js |
| fmt | 13621 | 7 | — | 0190-sliders.js |
| gridValues | 13630 | 8 | — | 0190-sliders.js |
| viewOk | 13639 | 4 | — | 0190-sliders.js |
| draw | 13643 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13754 | 27 | — | 0190-sliders.js |
| shortValue | 13783 | 10 | — | 0190-sliders.js |
| zoom | 13793 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13824 | 134 | — | 0190-sliders.js |
| showPoint | 13958 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13984 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14033 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14034 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14039 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14055 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14059 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14060 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14075 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14102 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14112 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14133 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14192 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14201 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14212 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14223 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14234 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14258 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14271 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14292 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14299 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14306 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14325 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14343 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14345 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14358 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14387 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14392 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14405 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14413 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14415 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14434 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14457 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14463 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14470 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14489 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14515 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14527 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14540 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14547 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14548 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14550 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14551 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14557 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14574 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14601 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14669 | 56 | — | 0230-area.js |
| syncAreaBox | 14726 | 8 | — | 0230-area.js |
| setAreaOpen | 14736 | 11 | — | 0230-area.js |
| revToggled | 14749 | 11 | — | 0230-area.js |
| revFailed | 14768 | 6 | — | 0230-area.js |
| revLit | 14774 | 1 | — | 0230-area.js |
| revTo3d | 14775 | 25 | — | 0230-area.js |
| revHint | 14802 | 5 | — | 0230-area.js |
| revReady | 14809 | 7 | — | 0230-area.js |
| buildShapes | 14820 | 27 | — | 0230-area.js |
| buildShapes2d | 14847 | 1 | — | 0230-area.js |
| drawShape2d | 14850 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14861 | 19 | — | 0230-area.js |
| areaG | 14880 | 1 | — | 0230-area.js |
| areaTyped | 14884 | 1 | — | 0230-area.js |
| areaPairChanged | 14885 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14952 | 16 | — | 0230-area.js |
| findCrossings | 14970 | 32 | — | 0230-area.js |
| niceNumber | 15004 | 14 | — | 0230-area.js |
| short | 15018 | 1 | — | 0230-area.js |
| numberPart | 15020 | 4 | — | 0230-area.js |
| splitRoots | 15025 | 8 | — | 0230-area.js |
| computeArea | 15036 | 10 | — | 0230-area.js |
| areaKey | 15047 | 4 | — | 0230-area.js |
| showAreaMode | 15051 | 7 | — | 0230-area.js |
| setAreaMode | 15058 | 11 | — | 0230-area.js |
| revealArea | 15070 | 9 | — | 0230-area.js |
| computeAreaOnly | 15080 | 72 | — | 0230-area.js |
| numberPartVec | 15152 | 1 | — | 0230-area.js |
| seriesY | 15155 | 11 | — | 0230-area.js |
| drawArea | 15166 | 88 | — | 0230-area.js |
| fmtK | 15255 | 5 | — | 0230-area.js |
| revState | 15261 | 4 | — | 0230-area.js |
| revUndoable | 15265 | 12 | — | 0230-area.js |
| revRestore | 15277 | 7 | — | 0230-area.js |
| revOpen | 15285 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15304 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15305 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15307 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15312 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15322 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15325 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15338 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15372 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15379 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15387 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15407 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15417 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15421 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15476 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15478 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15616 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15643 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15723 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15867 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15899 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15912 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15928 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15929 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15931 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15943 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15956 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15963 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15967 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15978 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16184 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16201 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16367 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16385 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16388 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16412 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16432 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16439 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16464 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16477 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16543 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16657 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16692 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16705 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16735 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16757 | 1 | — | 0260-volume.js |
| shapeTo3d | 16759 | 7 | — | 0260-volume.js |
| buildVolume3d | 16766 | 143 | — | 0260-volume.js |
| volumeAuto | 16911 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16923 | 6 | — | 0260-volume.js |
| drawSphere | 16931 | 25 | — | 0260-volume.js |
| clearVolume | 16957 | 8 | — | 0260-volume.js |
| setVolumeShade | 16967 | 15 | — | 0260-volume.js |
| solidNow | 16990 | 7 | — | 0260-volume.js |
| showSolidValues | 16997 | 17 | — | 0260-volume.js |
| solidRefresh | 17015 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17020 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17027 | 30 | — | 0260-volume.js |
| volumeSetup | 17058 | 10 | — | 0260-volume.js |
| realRegion | 17078 | 9 | — | 0260-volume.js |
| findRealRegion | 17087 | 58 | — | 0260-volume.js |
| signChanges | 17146 | 9 | — | 0260-volume.js |
| polar | 17155 | 1 | — | 0260-volume.js |
| regionExpr | 17158 | 6 | — | 0260-volume.js |
| regionNumeric | 17166 | 10 | — | 0260-volume.js |
| regionDigits | 17177 | 1 | — | 0260-volume.js |
| regionExact | 17183 | 1 | — | 0260-volume.js |
| regionIntegral | 17186 | 9 | — | 0260-volume.js |
| aboutValue | 17196 | 1 | — | 0260-volume.js |
| computeVolume | 17199 | 32 | — | 0260-volume.js |
| encOffer | 17234 | 9 | — | 0260-volume.js |
| computeSurface | 17245 | 64 | — | 0260-volume.js |
| encD | 17332 | 1 | — | 0260-volume.js |
| encGrid | 17334 | 5 | — | 0260-volume.js |
| encParts | 17340 | 22 | — | 0260-volume.js |
| encEdge | 17364 | 14 | — | 0260-volume.js |
| nearSimples | 17379 | 12 | — | 0260-volume.js |
| nearSimple | 17391 | 1 | — | 0260-volume.js |
| shiftSq | 17393 | 1 | — | 0260-volume.js |
| encValues | 17395 | 1 | — | 0260-volume.js |
| encRound | 17397 | 39 | — | 0260-volume.js |
| encRect | 17438 | 33 | — | 0260-volume.js |
| encSum | 17473 | 28 | — | 0260-volume.js |
| encNumeric | 17503 | 6 | — | 0260-volume.js |
| encText | 17510 | 12 | — | 0260-volume.js |
| encExpr | 17524 | 13 | — | 0260-volume.js |
| encIntegral | 17539 | 20 | — | 0260-volume.js |
| encRegion | 17562 | 34 | — | 0260-volume.js |
| computeEnclosed | 17597 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17687 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17688 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17702 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17719 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17721 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17820 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17892 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17909 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17909 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17911 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17918 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17933 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17941 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17947 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17981 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17991 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18003 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18087 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18093 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18111 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18184 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18186 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18195 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18220 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18251 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18317 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18337 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18350 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18361 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18362 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18368 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18418 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18419 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18425 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18449 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18458 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18489 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18496 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18499 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18506 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18524 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18528 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18551 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18558 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18563 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18564 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18744 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18757 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18807 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18815 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18831 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18865 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18883 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18884 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18891 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18897 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18909 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18914 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18929 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18948 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18969 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19019 | 10 | — | 0290-3d-plot-1.js |
| labText | 19030 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19033 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19034 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19045 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19060 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19065 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19084 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19099 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19128 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19130 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19132 | 1 | — | 0290-3d-plot-1.js |
| digits | 19134 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19144 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19148 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19155 | 29 | — | 0290-3d-plot-1.js |
| digText | 19185 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19194 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19196 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19198 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19202 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19214 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19294 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19303 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19319 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19326 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19495 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19522 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19551 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19572 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19584 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19597 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19610 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19670 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19673 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19702 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19780 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19811 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19853 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19899 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19906 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19912 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19921 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19926 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19932 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19933 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19934 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19938 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19939 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19940 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19948 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20000 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20024 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20081 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20111 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20142 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20166 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20173 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20228 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20235 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20446 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20465 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20508 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20511 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20512 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20514 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20518 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20524 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20639 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20687 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20707 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20842 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20855 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20912 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21033 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21198 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21241 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21441 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21462 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21464 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21475 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21494 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21525 | 1 | — | 0310-3d-plot-3.js |
| pp | 21527 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21530 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21537 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21547 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21554 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21592 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21632 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21640 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21647 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21677 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21679 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21686 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21703 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21717 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21792 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21907 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21977 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22006 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22059 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22084 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22143 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22155 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22407 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22411 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23194 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23207 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23228 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23259 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23479 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23480 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23482 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23491 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23492 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23494 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23497 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23498 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23504 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23515 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23516 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23529 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23562 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23574 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23594 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23617 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23641 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23662 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23677 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23697 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23722 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23732 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23755 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23784 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24308 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24314 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24316 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24335 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24393 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24397 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24403 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24411 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24423 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24625 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24628 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24631 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24632 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24633 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24659 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24666 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24678 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24687 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24707 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24730 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24736 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24740 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24759 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24797 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24841 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24875 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24877 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24878 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24884 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24886 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24898 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24911 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24923 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24934 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24953 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24966 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24988 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24995 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25007 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25012 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25057 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25085 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25100 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25137 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25205 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25416 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25441 | 14 | — | 0380-user-definitions.js |
| noteNames | 25456 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25472 | 26 | — | 0380-user-definitions.js |
| renameDef | 25502 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25511 | 1 | — | 0380-user-definitions.js |
| openDefs | 25512 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25659 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25667 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25686 | 9 | — | 0390-exchange-rates.js |
| openRates | 25695 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25729 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25739 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25740 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25749 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25760 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25770 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25814 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25834 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25845 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25858 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25871 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25872 | 28 | — | 0400-history-search-selection.js |
| selKey | 25905 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25906 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25930 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25955 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25963 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25991 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25999 | 12 | — | 0400-history-search-selection.js |
| selMore | 26011 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26084 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26089 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26101 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26102 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26118 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26127 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26152 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26177 | 12 | — | 0410-memory-keys.js |
| showMemory | 26189 | 6 | — | 0410-memory-keys.js |
| memOp | 26201 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26218 | 3 | — | 0410-memory-keys.js |
| memAdd | 26221 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26271 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26288 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26298 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26304 | 5 | — | 0420-what-is-new.js |
| closeNews | 26311 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26312 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26357 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26380 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26381 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26384 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26395 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26397 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26426 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26436 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26441 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26450 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26500 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26502 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26518 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26527 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26536 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26554 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26576 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26594 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26603 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26620 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26623 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26629 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26638 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26648 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26659 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26682 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26703 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26704 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26718 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26724 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26730 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26745 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26849 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26856 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26884 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26890 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26899 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26906 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26915 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26920 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26925 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26926 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26927 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26936 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26941 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26952 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26959 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26983 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26986 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27003 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27034 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27041 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27044 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27047 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27051 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27062 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27081 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27296 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27314 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27316 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27324 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27327 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27336 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27343 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27350 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27378 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27379 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27383 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27395 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27409 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27471 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27504 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27593 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27606 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27639 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27702 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27704 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27740 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27747 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27749 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27750 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27752 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27752 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27753 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27755 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27757 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27758 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27765 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27765 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27767 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27768 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27769 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27773 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27786 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27792 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27795 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27796 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27800 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27861 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27871 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27881 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27984 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28059 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28109 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28182 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28222 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28227 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28233 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28291 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28298 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28300 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28321 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28322 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28324 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28327 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28328 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28374 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28389 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28393 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28399 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28405 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28451 | 1 | — | 0450-conversion.js |
| fuelFrom | 28452 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28455 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28474 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28476 | 5 | — | 0460-statistics-1.js |
| statNum | 28482 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28497 | 5 | — | 0460-statistics-1.js |
| statVal | 28506 | 4 | — | 0460-statistics-1.js |
| statPlain | 28518 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28529 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28541 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28553 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28566 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28573 | 4 | — | 0460-statistics-1.js |
| statMedian | 28583 | 1 | — | 0460-statistics-1.js |
| statSum | 28587 | 5 | — | 0460-statistics-1.js |
| statOne | 28593 | 17 | — | 0460-statistics-1.js |
| allSame | 28613 | 1 | — | 0460-statistics-1.js |
| statLine | 28616 | 17 | — | 0460-statistics-1.js |
| statR2 | 28635 | 10 | — | 0460-statistics-1.js |
| statModels | 28646 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28765 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28775 | 14 | — | 0460-statistics-1.js |
| slipKey | 28817 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28819 | 155 | — | 0460-statistics-1.js |
| importDecode | 28989 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29006 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29027 | 7 | — | 0460-statistics-1.js |
| importParse | 29035 | 33 | — | 0460-statistics-1.js |
| importFailText | 29068 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29079 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29094 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29169 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29193 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29199 | 2 | — | 0460-statistics-1.js |
| noteWord | 29203 | 1 | — | 0460-statistics-1.js |
| noteUses | 29205 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29219 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29886 | 9 | — | 0460-statistics-1.js |
| DISTS | 29896 | 7 | — | 0460-statistics-1.js |
| distCheck | 29905 | 7 | — | 0460-statistics-1.js |
| distPdf | 29913 | 14 | — | 0460-statistics-1.js |
| distMoments | 29948 | 7 | — | 0470-statistics-2.js |
| distRange | 29955 | 8 | — | 0470-statistics-2.js |
| distExpr | 29969 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29986 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30029 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30057 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30073 | 8 | — | 0470-statistics-2.js |
| tickNum | 30081 | 1 | — | 0470-statistics-2.js |
| binStep | 30085 | 10 | — | 0470-statistics-2.js |
| statPoly | 30096 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30117 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30119 | 1 | — | 0470-statistics-2.js |
| statsNow | 30125 | 1 | — | 0470-statistics-2.js |
| statsWith | 30132 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30144 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30167 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30181 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30918 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31283 | 1 | — | 0480-tools-1.js |
| toolMatches | 31284 | 6 | — | 0480-tools-1.js |
| toolTexts | 31295 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31308 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31317 | 4 | — | 0480-tools-1.js |
| toolMoment | 31326 | 1 | — | 0480-tools-1.js |
| toolCopy | 31327 | 1 | — | 0480-tools-1.js |
| toolKeep | 31328 | 1 | — | 0480-tools-1.js |
| toolMemo | 31330 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31331 | 1 | — | 0480-tools-1.js |
| itApi | 31332 | 8 | — | 0480-tools-1.js |
| loadCAD | 31341 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31347 | 4 | — | 0480-tools-1.js |
| cadApi | 31351 | 12 | — | 0480-tools-1.js |
| openCAD | 31363 | 4 | — | 0480-tools-1.js |
| pickCad | 31369 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31394 | 8 | — | 0480-tools-1.js |
| cadArrived | 31402 | 26 | — | 0480-tools-1.js |
| loadAR | 31429 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31432 | 4 | — | 0480-tools-1.js |
| arApi | 31438 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31445 | 3 | — | 0480-tools-1.js |
| loadTech | 31451 | 4 | — | 0480-tools-1.js |
| jsonOf | 31455 | 1 | — | 0480-tools-1.js |
| techApi | 31456 | 23 | — | 0480-tools-1.js |
| openTech | 31479 | 3 | — | 0480-tools-1.js |
| addToolLine | 31484 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31497 | 1 | — | 0480-tools-1.js |
| itKindOf | 31502 | 15 | — | 0480-tools-1.js |
| itWork | 31517 | 4 | — | 0480-tools-1.js |
| itPreview | 31522 | 8 | — | 0480-tools-1.js |
| itCommit | 31531 | 8 | — | 0480-tools-1.js |
| updateItBand | 31542 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31558 | 3 | — | 0480-tools-1.js |
| useTool | 31561 | 11 | — | 0480-tools-1.js |
| toolRow | 31572 | 5 | — | 0480-tools-1.js |
| openTools | 31577 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31620 | 2 | — | 0480-tools-1.js |
| PV | 31623 | 23 | — | 0480-tools-1.js |
| PHYS | 31648 | 144 | — | 0480-tools-1.js |
| sigDigits | 31793 | 8 | — | 0480-tools-1.js |
| sigRound | 31803 | 13 | — | 0480-tools-1.js |
| unitShow | 31817 | 1 | — | 0480-tools-1.js |
| supNum | 31818 | 1 | — | 0480-tools-1.js |
| unitDim | 31821 | 8 | — | 0480-tools-1.js |
| physValue | 31831 | 11 | — | 0480-tools-1.js |
| physParse | 31843 | 6 | — | 0480-tools-1.js |
| physSolve | 31850 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31890 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32089 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32090 | 1 | — | 0480-tools-1.js |
| prRng | 32093 | 5 | — | 0480-tools-1.js |
| prGcd | 32098 | 1 | — | 0480-tools-1.js |
| prQ | 32099 | 1 | — | 0480-tools-1.js |
| prQtext | 32100 | 1 | — | 0480-tools-1.js |
| prPoly | 32103 | 9 | — | 0480-tools-1.js |
| prMake | 32113 | 75 | — | 0480-tools-1.js |
| prSteps | 32189 | 1 | — | 0480-tools-1.js |
| prAsk | 32190 | 6 | — | 0480-tools-1.js |
| prAnswer | 32197 | 8 | — | 0480-tools-1.js |
| prParts | 32206 | 7 | — | 0480-tools-1.js |
| prJudge | 32214 | 23 | — | 0480-tools-1.js |
| prHint | 32238 | 11 | — | 0480-tools-1.js |
| prRedo | 32249 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32250 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32251 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32255 | 2 | — | 0480-tools-1.js |
| prIsIT | 32257 | 1 | — | 0480-tools-1.js |
| prSub | 32258 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32259 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32260 | 76 | — | 0480-tools-1.js |
| prAskIT | 32336 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32362 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32374 | 18 | — | 0480-tools-1.js |
| prHintIT | 32393 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32421 | 32 | — | 0480-tools-1.js |
| itGoName | 32569 | 6 | — | 0490-tools-2.js |
| itGo | 32575 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32580 | 23 | — | 0490-tools-2.js |
| openITIndex | 32603 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32617 | 13 | — | 0490-tools-2.js |
| prPrint | 32630 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32640 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32750 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32834 | 1 | — | 0490-tools-2.js |
| cardOf | 32843 | 1 | — | 0490-tools-2.js |
| levelName | 32844 | 1 | — | 0490-tools-2.js |
| openLearn | 32845 | 30 | — | 0490-tools-2.js |
| cardGraph | 32876 | 34 | — | 0490-tools-2.js |
| cardExample | 32913 | 18 | — | 0490-tools-2.js |
| cardSection | 32931 | 1 | — | 0490-tools-2.js |
| symLearned | 32948 | 1 | — | 0490-tools-2.js |
| symDictInto | 32949 | 26 | — | 0490-tools-2.js |
| symExample | 32977 | 5 | — | 0490-tools-2.js |
| symSlider | 32983 | 25 | — | 0490-tools-2.js |
| openSymCard | 33009 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33036 | 33 | — | 0490-tools-2.js |
| openCard | 33070 | 34 | — | 0490-tools-2.js |
| autoArgs | 33105 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33115 | 27 | — | 0490-tools-2.js |
| keyWhere | 33146 | 8 | — | 0490-tools-2.js |
| howShown | 33154 | 1 | — | 0490-tools-2.js |
| howGo | 33155 | 1 | — | 0490-tools-2.js |
| howRow | 33156 | 9 | — | 0490-tools-2.js |
| cardForLine | 33166 | 24 | — | 0490-tools-2.js |
| cardKeys | 33191 | 1 | — | 0490-tools-2.js |
| cardHow | 33196 | 7 | — | 0490-tools-2.js |
| lsE | 33204 | 1 | — | 0490-tools-2.js |
| lsS | 33205 | 1 | — | 0490-tools-2.js |
| lessonFill | 33216 | 10 | — | 0490-tools-2.js |
| prHow | 33227 | 1 | — | 0490-tools-2.js |
| unitSheet | 33230 | 10 | — | 0490-tools-2.js |
| newestLine | 33243 | 1 | — | 0490-tools-2.js |
| openToolId | 33244 | 1 | — | 0490-tools-2.js |
| open3dTry | 33245 | 7 | — | 0490-tools-2.js |
| needLine | 33252 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33253 | 36 | — | 0490-tools-2.js |
| openAppCard | 33289 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33308 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33313 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33321 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33333 | 8 | — | 0500-lists.js |
| openLists | 33341 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33351 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33410 | 2 | — | 0510-result-actions.js |
| copyActs | 33412 | 1 | — | 0510-result-actions.js |
| valueSheet | 33413 | 6 | — | 0510-result-actions.js |
| resultSheet | 33421 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33435 | 7 | — | 0510-result-actions.js |
| keepResult | 33447 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33614 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33816 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33852 | 10 | — | 0520-settings.js |
| fitBar | 33868 | 8 | — | 0520-settings.js |
| fitEntry | 33886 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33902 | 10 | — | 0520-settings.js |
| precisionSheet | 33913 | 14 | — | 0520-settings.js |
| cycle | 33927 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33953 | 5 | — | 0530-about.js |
| shareApp | 33959 | 6 | — | 0530-about.js |
| sendFeedback | 33967 | 9 | — | 0530-about.js |
| openAbout | 33976 | 51 | — | 0530-about.js |
| loadLicenses | 34028 | 10 | — | 0530-about.js |
| openLicenses | 34038 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34068 | 1 | — | 0540-pro.js |
| proPrompt | 34074 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34111 | 5 | — | 0540-pro.js |
| openTerms | 34119 | 1 | — | 0540-pro.js |
| cautionLine | 34125 | 4 | — | 0540-pro.js |
| joinSentences | 34130 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34135 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34147 | 1 | — | 0540-pro.js |
| PRO_LINE | 34149 | 24 | — | 0540-pro.js |
| PRO_INFO | 34174 | 32 | — | 0540-pro.js |
| proFeatures | 34210 | 7 | — | 0540-pro.js |
| proIco | 34240 | 6 | — | 0540-pro.js |
| freeFeatures | 34247 | 6 | — | 0540-pro.js |
| openPro | 34253 | 7 | — | 0540-pro.js |
| proStrip | 34264 | 18 | — | 0540-pro.js |
| fillPro | 34282 | 78 | — | 0540-pro.js |
| buyPro | 34360 | 4 | — | 0540-pro.js |
| restorePro | 34364 | 5 | — | 0540-pro.js |
| proChanged | 34370 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34386 | 30 | — | 0550-export.js |
| plainNumber | 34421 | 4 | — | 0550-export.js |
| clearHistImport | 34433 | 4 | histImport | 0550-export.js |
| importHistory | 34437 | 6 | histImport | 0550-export.js |
| csvContext | 34458 | 6 | — | 0550-export.js |
| readContext | 34464 | 13 | — | 0550-export.js |
| mapSnapshot | 34477 | 1 | — | 0550-export.js |
| fitFormOk | 34482 | 1 | — | 0550-export.js |
| histArith | 34488 | 28 | — | 0550-export.js |
| histValueOk | 34516 | 1 | — | 0550-export.js |
| histDec | 34524 | 1 | — | 0550-export.js |
| histKindCell | 34532 | 1 | — | 0550-export.js |
| histValueCell | 34539 | 1 | — | 0550-export.js |
| histSolFits | 34542 | 9 | — | 0550-export.js |
| histValueFits | 34554 | 21 | — | 0550-export.js |
| histToolFromFile | 34579 | 15 | — | 0550-export.js |
| histKeyExpr | 34595 | 1 | — | 0550-export.js |
| histFromComma | 34597 | 7 | — | 0550-export.js |
| histFromFile | 34608 | 6 | — | 0550-export.js |
| histExprFromFile | 34617 | 4 | — | 0550-export.js |
| histMinute | 34623 | 1 | — | 0550-export.js |
| histFileSame | 34636 | 23 | — | 0550-export.js |
| histAnswerKey | 34662 | 6 | — | 0550-export.js |
| histSameLine | 34671 | 2 | — | 0550-export.js |
| renumberRead | 34677 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34692 | 6 | — | 0550-export.js |
| parseHistoryFile | 34699 | 91 | — | 0550-export.js |
| histCsvKey | 34815 | 1 | — | 0550-export.js |
| readHistoryFile | 34824 | 85 | histPinned | 0550-export.js |
| historyFileText | 34913 | 1 | — | 0550-export.js |
| exportHistory | 34916 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34947 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34952 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34960 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34970 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34976 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34985 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35003 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35033 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35056 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35063 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35098 | 7 | — | 0570-back-pause.js |
| resetKeys | 35109 | 5 | — | 0570-back-pause.js |
| resetSheet | 35114 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35139 | 12 | — | 0570-back-pause.js |
| undoReady | 35153 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35157 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35159 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35162 | 7 | — | 0570-back-pause.js |
| resetAll | 35169 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35199 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35205 | 10 | — | 0570-back-pause.js |
| resetUndo | 35215 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35275 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35284 | 4 | — | 0570-back-pause.js |
| plainObj | 35288 | 1 | — | 0570-back-pause.js |
| keptInner | 35290 | 1 | — | 0570-back-pause.js |
| nameOk | 35292 | 1 | — | 0570-back-pause.js |
| textOk | 35293 | 1 | — | 0570-back-pause.js |
| defVarOk | 35294 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35295 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35298 | 2 | — | 0570-back-pause.js |
| backupValue | 35301 | 53 | — | 0570-back-pause.js |
| backupCheck | 35357 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35406 | 4 | — | 0570-back-pause.js |
| utf8Size | 35431 | 10 | — | 0570-back-pause.js |
| megabytes | 35441 | 1 | — | 0570-back-pause.js |
| groupedInt | 35442 | 1 | — | 0570-back-pause.js |
| backupOver | 35444 | 35 | — | 0570-back-pause.js |
| backupData | 35480 | 23 | — | 0570-back-pause.js |
| backupExport | 35503 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35540 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35554 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35572 | 13 | — | 0570-back-pause.js |
| backupArrived | 35586 | 7 | — | 0570-back-pause.js |
| backupSheet | 35594 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35624 | 12 | — | 0570-back-pause.js |
| backupApply | 35636 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35684 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35685 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35718 | 3 | — | 0580-boot.js |
| activeSkin | 35721 | 1 | — | 0580-boot.js |
| skinFace | 35723 | 6 | — | 0580-boot.js |
| openSettingAt | 35730 | 8 | — | 0580-boot.js |
| openThemes | 35739 | 5 | — | 0580-boot.js |
| closeSkinTip | 35749 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35750 | 21 | skinTip | 0580-boot.js |
| tellBars | 35774 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35784 | 7 | — | 0580-boot.js |
| addKeyHint | 35792 | 4 | — | 0580-boot.js |
| syncKeyHints | 35796 | 6 | — | 0580-boot.js |
| fitKeyHints | 35804 | 13 | — | 0580-boot.js |
| applyTheme | 35818 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35849 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35873 | 20 | — | 0580-boot.js |
| chooseLanguage | 35896 | 5 | — | 0580-boot.js |
| langAutoLabel | 35902 | 5 | — | 0580-boot.js |
| langAutoNote | 35907 | 1 | — | 0580-boot.js |
| setLanguage | 35908 | 25 | — | 0580-boot.js |
| boot | 35957 | 28 | — | 0580-boot.js |
| startupMark | 35990 | 8 | — | 0580-boot.js |
| startEngine | 35998 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
