# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,077、ページの関数の一番上の関数 1,577、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22432 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30202 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29240 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23805 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22176 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5077 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27102 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25226 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15999 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33635 | 202 | settings | 0520-settings.js |
| openPlot | 13168 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21262 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24444 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31911 | 191 | tools | 0480-tools-1.js |
| openWhole | 8690 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18585 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20256 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19347 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16222 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21054 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30939 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28840 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10977 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25533 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31669 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16787 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15744 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15499 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13845 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20728 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11139 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27332 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10430 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25706 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7844 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25834 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29113 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 46 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12025 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35705 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5054 | 3 | 2 | commit, commitWork |
| stopping | 5054 | 3 | 2 | commit, commitWork |
| skinTip | 35770 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5054 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11485 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12025 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34452 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26547 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33965 | 3 | 1 | startEngine |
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
| stepKeepOpts | 10171 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10172 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10184 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10195 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10257 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10296 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10414 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10456 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10463 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10464 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10477 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10478 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10479 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10485 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10511 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10519 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10585 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10627 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10636 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10645 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10654 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10664 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10678 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10694 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10699 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10711 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10712 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10713 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10715 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10718 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10725 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10737 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10738 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10740 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10749 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10752 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10763 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10764 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10781 | 8 | — | 0150-a-line-of-the.js |
| memValue | 10793 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10807 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10808 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10810 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10857 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10875 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10883 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10904 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10905 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10916 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10929 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10963 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10977 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11131 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11140 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11158 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11167 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11188 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11194 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11215 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11221 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11231 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11246 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11278 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11283 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11322 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11347 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11391 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11458 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11466 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11486 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11491 | 14 | — | 0160-examples.js |
| runStarter | 11505 | 6 | nextOpts | 0160-examples.js |
| useExample | 11655 | 5 | — | 0160-examples.js |
| openExamples | 11660 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11694 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11729 | 7 | — | 0170-catalogs.js |
| catName | 11773 | 1 | — | 0170-catalogs.js |
| openCatalog | 11892 | 73 | — | 0170-catalogs.js |
| catalogRow | 11965 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11998 | 11 | — | 0170-catalogs.js |
| useItem | 12009 | 5 | — | 0170-catalogs.js |
| unitText | 12051 | 5 | — | 0170-catalogs.js |
| loadSugData | 12056 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12063 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12091 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12107 | 15 | — | 0170-catalogs.js |
| unitsIn | 12124 | 14 | — | 0170-catalogs.js |
| unitNote | 12138 | 1 | — | 0170-catalogs.js |
| conversionChips | 12140 | 13 | — | 0170-catalogs.js |
| nameChips | 12155 | 40 | — | 0170-catalogs.js |
| unitCategory | 12196 | 4 | — | 0170-catalogs.js |
| showSuggest | 12200 | 11 | — | 0170-catalogs.js |
| applySuggest | 12212 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12233 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12275 | 62 | — | 0170-catalogs.js |
| argContext | 12342 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12360 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12396 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12424 | 1 | — | 0180-plot.js |
| topParts | 12426 | 12 | — | 0180-plot.js |
| topEquals | 12439 | 9 | — | 0180-plot.js |
| lineItems | 12451 | 28 | — | 0180-plot.js |
| equal2dKey | 12483 | 1 | — | 0180-plot.js |
| equal2dFor | 12484 | 9 | — | 0180-plot.js |
| plotItems | 12493 | 7 | — | 0180-plot.js |
| itemDefines | 12503 | 1 | — | 0180-plot.js |
| boxKind | 12517 | 1 | — | 0180-plot.js |
| tRange | 12519 | 1 | — | 0180-plot.js |
| sampleCurve | 12521 | 27 | — | 0180-plot.js |
| marchCells | 12550 | 48 | — | 0180-plot.js |
| gridAxis | 12598 | 1 | — | 0180-plot.js |
| computeImplicit | 12600 | 50 | — | 0180-plot.js |
| implicitWindow | 12651 | 8 | — | 0180-plot.js |
| shownExpr | 12662 | 1 | — | 0180-plot.js |
| setItems | 12663 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12703 | 1 | — | 0190-sliders.js |
| sliderLetters | 12705 | 13 | — | 0190-sliders.js |
| withSliders | 12719 | 4 | — | 0190-sliders.js |
| sliderOf | 12726 | 9 | — | 0190-sliders.js |
| sliderSet | 12735 | 5 | — | 0190-sliders.js |
| sliderNum | 12741 | 5 | — | 0190-sliders.js |
| sliderValues | 12746 | 5 | — | 0190-sliders.js |
| sliderShown | 12751 | 1 | — | 0190-sliders.js |
| sliderBox | 12754 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12880 | 22 | — | 0190-sliders.js |
| sliderGif | 12904 | 39 | — | 0190-sliders.js |
| frameWithBand | 12944 | 12 | — | 0190-sliders.js |
| closedCurve | 12958 | 6 | — | 0190-sliders.js |
| selfCrossings | 12970 | 35 | — | 0190-sliders.js |
| crossesItself | 13005 | 38 | — | 0190-sliders.js |
| overlapShare | 13046 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13082 | 1 | — | 0190-sliders.js |
| curveValue | 13083 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13097 | 23 | — | 0190-sliders.js |
| computeCurves | 13120 | 9 | — | 0190-sliders.js |
| curvesBox | 13130 | 8 | — | 0190-sliders.js |
| drawCurves | 13138 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13158 | 10 | — | 0190-sliders.js |
| openPlot | 13168 | 197 | — | 0190-sliders.js |
| openPlotWith | 13373 | 30 | — | 0190-sliders.js |
| askEngine | 13409 | 4 | — | 0190-sliders.js |
| numValue | 13417 | 4 | — | 0190-sliders.js |
| exactText | 13422 | 4 | — | 0190-sliders.js |
| applyPending | 13427 | 45 | — | 0190-sliders.js |
| compute | 13472 | 92 | — | 0190-sliders.js |
| autoView | 13564 | 50 | — | 0190-sliders.js |
| ctlRoom | 13615 | 4 | — | 0190-sliders.js |
| withoutRoom | 13620 | 5 | — | 0190-sliders.js |
| gifRoom | 13626 | 5 | — | 0190-sliders.js |
| niceStep | 13631 | 6 | — | 0190-sliders.js |
| engineNum | 13638 | 3 | — | 0190-sliders.js |
| fmt | 13642 | 7 | — | 0190-sliders.js |
| gridValues | 13651 | 8 | — | 0190-sliders.js |
| viewOk | 13660 | 4 | — | 0190-sliders.js |
| draw | 13664 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13775 | 27 | — | 0190-sliders.js |
| shortValue | 13804 | 10 | — | 0190-sliders.js |
| zoom | 13814 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13845 | 134 | — | 0190-sliders.js |
| showPoint | 13979 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14005 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14054 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14055 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14060 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14076 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14080 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14081 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14096 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14123 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14133 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14154 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14210 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14211 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14213 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14222 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14233 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14244 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14255 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14279 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14292 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14313 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14327 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14346 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14364 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14366 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14379 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14406 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14408 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14413 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14426 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14434 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14436 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14455 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14478 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14484 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14491 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14510 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14536 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14548 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14561 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14568 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14569 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14571 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14572 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14578 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14595 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14622 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14690 | 56 | — | 0230-area.js |
| syncAreaBox | 14747 | 8 | — | 0230-area.js |
| setAreaOpen | 14757 | 11 | — | 0230-area.js |
| revToggled | 14770 | 11 | — | 0230-area.js |
| revFailed | 14789 | 6 | — | 0230-area.js |
| revLit | 14795 | 1 | — | 0230-area.js |
| revTo3d | 14796 | 25 | — | 0230-area.js |
| revHint | 14823 | 5 | — | 0230-area.js |
| revReady | 14830 | 7 | — | 0230-area.js |
| buildShapes | 14841 | 27 | — | 0230-area.js |
| buildShapes2d | 14868 | 1 | — | 0230-area.js |
| drawShape2d | 14871 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14882 | 19 | — | 0230-area.js |
| areaG | 14901 | 1 | — | 0230-area.js |
| areaTyped | 14905 | 1 | — | 0230-area.js |
| areaPairChanged | 14906 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14973 | 16 | — | 0230-area.js |
| findCrossings | 14991 | 32 | — | 0230-area.js |
| niceNumber | 15025 | 14 | — | 0230-area.js |
| short | 15039 | 1 | — | 0230-area.js |
| numberPart | 15041 | 4 | — | 0230-area.js |
| splitRoots | 15046 | 8 | — | 0230-area.js |
| computeArea | 15057 | 10 | — | 0230-area.js |
| areaKey | 15068 | 4 | — | 0230-area.js |
| showAreaMode | 15072 | 7 | — | 0230-area.js |
| setAreaMode | 15079 | 11 | — | 0230-area.js |
| revealArea | 15091 | 9 | — | 0230-area.js |
| computeAreaOnly | 15101 | 72 | — | 0230-area.js |
| numberPartVec | 15173 | 1 | — | 0230-area.js |
| seriesY | 15176 | 11 | — | 0230-area.js |
| drawArea | 15187 | 88 | — | 0230-area.js |
| fmtK | 15276 | 5 | — | 0230-area.js |
| revState | 15282 | 4 | — | 0230-area.js |
| revUndoable | 15286 | 12 | — | 0230-area.js |
| revRestore | 15298 | 7 | — | 0230-area.js |
| revOpen | 15306 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15325 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15326 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15328 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15333 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15343 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15346 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15359 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15393 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15400 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15408 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15428 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15438 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15442 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15497 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15499 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15637 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15664 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15744 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15888 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15920 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15933 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15949 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15950 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15952 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15964 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15977 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15984 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15988 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15999 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16205 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16222 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16388 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16406 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16409 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16433 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16453 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16460 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16485 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16498 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16564 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16678 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16713 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16726 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16756 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16778 | 1 | — | 0260-volume.js |
| shapeTo3d | 16780 | 7 | — | 0260-volume.js |
| buildVolume3d | 16787 | 143 | — | 0260-volume.js |
| volumeAuto | 16932 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16944 | 6 | — | 0260-volume.js |
| drawSphere | 16952 | 25 | — | 0260-volume.js |
| clearVolume | 16978 | 8 | — | 0260-volume.js |
| setVolumeShade | 16988 | 15 | — | 0260-volume.js |
| solidNow | 17011 | 7 | — | 0260-volume.js |
| showSolidValues | 17018 | 17 | — | 0260-volume.js |
| solidRefresh | 17036 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17041 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17048 | 30 | — | 0260-volume.js |
| volumeSetup | 17079 | 10 | — | 0260-volume.js |
| realRegion | 17099 | 9 | — | 0260-volume.js |
| findRealRegion | 17108 | 58 | — | 0260-volume.js |
| signChanges | 17167 | 9 | — | 0260-volume.js |
| polar | 17176 | 1 | — | 0260-volume.js |
| regionExpr | 17179 | 6 | — | 0260-volume.js |
| regionNumeric | 17187 | 10 | — | 0260-volume.js |
| regionDigits | 17198 | 1 | — | 0260-volume.js |
| regionExact | 17204 | 1 | — | 0260-volume.js |
| regionIntegral | 17207 | 9 | — | 0260-volume.js |
| aboutValue | 17217 | 1 | — | 0260-volume.js |
| computeVolume | 17220 | 32 | — | 0260-volume.js |
| encOffer | 17255 | 9 | — | 0260-volume.js |
| computeSurface | 17266 | 64 | — | 0260-volume.js |
| encD | 17353 | 1 | — | 0260-volume.js |
| encGrid | 17355 | 5 | — | 0260-volume.js |
| encParts | 17361 | 22 | — | 0260-volume.js |
| encEdge | 17385 | 14 | — | 0260-volume.js |
| nearSimples | 17400 | 12 | — | 0260-volume.js |
| nearSimple | 17412 | 1 | — | 0260-volume.js |
| shiftSq | 17414 | 1 | — | 0260-volume.js |
| encValues | 17416 | 1 | — | 0260-volume.js |
| encRound | 17418 | 39 | — | 0260-volume.js |
| encRect | 17459 | 33 | — | 0260-volume.js |
| encSum | 17494 | 28 | — | 0260-volume.js |
| encNumeric | 17524 | 6 | — | 0260-volume.js |
| encText | 17531 | 12 | — | 0260-volume.js |
| encExpr | 17545 | 13 | — | 0260-volume.js |
| encIntegral | 17560 | 20 | — | 0260-volume.js |
| encRegion | 17583 | 34 | — | 0260-volume.js |
| computeEnclosed | 17618 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17708 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17709 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17723 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17740 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17742 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17841 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17913 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17930 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17930 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17932 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17939 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17954 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17962 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17968 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18002 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18012 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18024 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18108 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18114 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18132 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18205 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18207 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18216 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18241 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18272 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18338 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18358 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18371 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18382 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18383 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18389 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18439 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18440 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18446 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18470 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18479 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18510 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18517 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18520 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18527 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18545 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18549 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18572 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18579 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18584 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18585 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18765 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18778 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18828 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18836 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18852 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18886 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18904 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18905 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18912 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18918 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18930 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18935 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18950 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18969 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18990 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19040 | 10 | — | 0290-3d-plot-1.js |
| labText | 19051 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19054 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19055 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19066 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19081 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19086 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19105 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19120 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19149 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19151 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19153 | 1 | — | 0290-3d-plot-1.js |
| digits | 19155 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19165 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19169 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19176 | 29 | — | 0290-3d-plot-1.js |
| digText | 19206 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19215 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19217 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19219 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19223 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19235 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19315 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19324 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19340 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19347 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19516 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19543 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19572 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19593 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19605 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19618 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19631 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19691 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19694 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19723 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19801 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19832 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19874 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19920 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19927 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19933 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19942 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19947 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19953 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19954 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19955 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19959 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19960 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19961 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19969 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20021 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20045 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20102 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20132 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20163 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20187 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20194 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20249 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20256 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20467 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20486 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20529 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20532 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20533 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20535 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20539 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20545 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20660 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20708 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20728 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20863 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20876 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20933 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21054 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21219 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21262 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21462 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21483 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21485 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21496 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21515 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21546 | 1 | — | 0310-3d-plot-3.js |
| pp | 21548 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21551 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21558 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21568 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21575 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21613 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21653 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21661 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21668 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21698 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21700 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21707 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21724 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21738 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21813 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21928 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21998 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22027 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22080 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22105 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22164 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22176 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22428 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22432 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23215 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23228 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23249 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23280 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23500 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23501 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23503 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23512 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23513 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23515 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23518 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23519 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23525 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23536 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23537 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23550 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23583 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23595 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23615 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23638 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23662 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23683 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23698 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23718 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23743 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23753 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23776 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23805 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24329 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24335 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24337 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24356 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24414 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24418 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24424 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24432 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24444 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24646 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24649 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24652 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24653 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24654 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24680 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24687 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24699 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24708 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24728 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24751 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24757 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24761 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24780 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24818 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24862 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24896 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24898 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24899 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24905 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24907 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24919 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24932 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24944 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24955 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24974 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24987 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25009 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25016 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25028 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25033 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25078 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25106 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25121 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25158 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25226 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25437 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25462 | 14 | — | 0380-user-definitions.js |
| noteNames | 25477 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25493 | 26 | — | 0380-user-definitions.js |
| renameDef | 25523 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25532 | 1 | — | 0380-user-definitions.js |
| openDefs | 25533 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25680 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25688 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25707 | 9 | — | 0390-exchange-rates.js |
| openRates | 25716 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25750 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25760 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25761 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25770 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25781 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25791 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25835 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25855 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25866 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25879 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25892 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25893 | 28 | — | 0400-history-search-selection.js |
| selKey | 25926 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25927 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25951 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25976 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25984 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26012 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26020 | 12 | — | 0400-history-search-selection.js |
| selMore | 26032 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26105 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26110 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26122 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26123 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26139 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26148 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26173 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26198 | 12 | — | 0410-memory-keys.js |
| showMemory | 26210 | 6 | — | 0410-memory-keys.js |
| memOp | 26222 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26239 | 3 | — | 0410-memory-keys.js |
| memAdd | 26242 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26292 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26309 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26319 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26325 | 5 | — | 0420-what-is-new.js |
| closeNews | 26332 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26333 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26378 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26401 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26402 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26405 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26416 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26418 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26447 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26457 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26462 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26471 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26521 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26523 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26539 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26548 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26557 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26575 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26597 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26615 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26624 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26641 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26644 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26650 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26659 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26669 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26680 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26703 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26724 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26725 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26739 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26745 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26751 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26766 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26870 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26877 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26905 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26911 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26920 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26927 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26936 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26941 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26946 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26947 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26948 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26957 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26962 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26973 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26980 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27004 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27007 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27024 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27055 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27062 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27065 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27068 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27072 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27083 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27102 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27317 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27335 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27337 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27345 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27348 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27357 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27364 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27371 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27399 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27400 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27404 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27416 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27430 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27492 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27525 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27614 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27627 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27660 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27723 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27725 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27761 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27768 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27770 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27773 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27773 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27774 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27776 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27778 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27779 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27782 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27786 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27786 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27788 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27789 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27790 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27792 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27794 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27807 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27813 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27816 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27817 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27821 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27882 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27892 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27902 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28005 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28080 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28130 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28203 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28243 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28248 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28254 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28312 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28319 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28321 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28341 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28342 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28343 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28345 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28348 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28349 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28395 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28410 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28414 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28420 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28426 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28472 | 1 | — | 0450-conversion.js |
| fuelFrom | 28473 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28476 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28495 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28497 | 5 | — | 0460-statistics-1.js |
| statNum | 28503 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28518 | 5 | — | 0460-statistics-1.js |
| statVal | 28527 | 4 | — | 0460-statistics-1.js |
| statPlain | 28539 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28550 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28562 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28574 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28587 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28594 | 4 | — | 0460-statistics-1.js |
| statMedian | 28604 | 1 | — | 0460-statistics-1.js |
| statSum | 28608 | 5 | — | 0460-statistics-1.js |
| statOne | 28614 | 17 | — | 0460-statistics-1.js |
| allSame | 28634 | 1 | — | 0460-statistics-1.js |
| statLine | 28637 | 17 | — | 0460-statistics-1.js |
| statR2 | 28656 | 10 | — | 0460-statistics-1.js |
| statModels | 28667 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28786 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28796 | 14 | — | 0460-statistics-1.js |
| slipKey | 28838 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28840 | 155 | — | 0460-statistics-1.js |
| importDecode | 29010 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29027 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29048 | 7 | — | 0460-statistics-1.js |
| importParse | 29056 | 33 | — | 0460-statistics-1.js |
| importFailText | 29089 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29100 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29115 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29190 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29214 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29220 | 2 | — | 0460-statistics-1.js |
| noteWord | 29224 | 1 | — | 0460-statistics-1.js |
| noteUses | 29226 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29240 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29907 | 9 | — | 0460-statistics-1.js |
| DISTS | 29917 | 7 | — | 0460-statistics-1.js |
| distCheck | 29926 | 7 | — | 0460-statistics-1.js |
| distPdf | 29934 | 14 | — | 0460-statistics-1.js |
| distMoments | 29969 | 7 | — | 0470-statistics-2.js |
| distRange | 29976 | 8 | — | 0470-statistics-2.js |
| distExpr | 29990 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30007 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30050 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30078 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30094 | 8 | — | 0470-statistics-2.js |
| tickNum | 30102 | 1 | — | 0470-statistics-2.js |
| binStep | 30106 | 10 | — | 0470-statistics-2.js |
| statPoly | 30117 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30138 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30140 | 1 | — | 0470-statistics-2.js |
| statsNow | 30146 | 1 | — | 0470-statistics-2.js |
| statsWith | 30153 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30165 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30188 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30202 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30939 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31304 | 1 | — | 0480-tools-1.js |
| toolMatches | 31305 | 6 | — | 0480-tools-1.js |
| toolTexts | 31316 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31329 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31338 | 4 | — | 0480-tools-1.js |
| toolMoment | 31347 | 1 | — | 0480-tools-1.js |
| toolCopy | 31348 | 1 | — | 0480-tools-1.js |
| toolKeep | 31349 | 1 | — | 0480-tools-1.js |
| toolMemo | 31351 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31352 | 1 | — | 0480-tools-1.js |
| itApi | 31353 | 8 | — | 0480-tools-1.js |
| loadCAD | 31362 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31368 | 4 | — | 0480-tools-1.js |
| cadApi | 31372 | 12 | — | 0480-tools-1.js |
| openCAD | 31384 | 4 | — | 0480-tools-1.js |
| pickCad | 31390 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31415 | 8 | — | 0480-tools-1.js |
| cadArrived | 31423 | 26 | — | 0480-tools-1.js |
| loadAR | 31450 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31453 | 4 | — | 0480-tools-1.js |
| arApi | 31459 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31466 | 3 | — | 0480-tools-1.js |
| loadTech | 31472 | 4 | — | 0480-tools-1.js |
| jsonOf | 31476 | 1 | — | 0480-tools-1.js |
| techApi | 31477 | 23 | — | 0480-tools-1.js |
| openTech | 31500 | 3 | — | 0480-tools-1.js |
| addToolLine | 31505 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31518 | 1 | — | 0480-tools-1.js |
| itKindOf | 31523 | 15 | — | 0480-tools-1.js |
| itWork | 31538 | 4 | — | 0480-tools-1.js |
| itPreview | 31543 | 8 | — | 0480-tools-1.js |
| itCommit | 31552 | 8 | — | 0480-tools-1.js |
| updateItBand | 31563 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31579 | 3 | — | 0480-tools-1.js |
| useTool | 31582 | 11 | — | 0480-tools-1.js |
| toolRow | 31593 | 5 | — | 0480-tools-1.js |
| openTools | 31598 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31641 | 2 | — | 0480-tools-1.js |
| PV | 31644 | 23 | — | 0480-tools-1.js |
| PHYS | 31669 | 144 | — | 0480-tools-1.js |
| sigDigits | 31814 | 8 | — | 0480-tools-1.js |
| sigRound | 31824 | 13 | — | 0480-tools-1.js |
| unitShow | 31838 | 1 | — | 0480-tools-1.js |
| supNum | 31839 | 1 | — | 0480-tools-1.js |
| unitDim | 31842 | 8 | — | 0480-tools-1.js |
| physValue | 31852 | 11 | — | 0480-tools-1.js |
| physParse | 31864 | 6 | — | 0480-tools-1.js |
| physSolve | 31871 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31911 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32110 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32111 | 1 | — | 0480-tools-1.js |
| prRng | 32114 | 5 | — | 0480-tools-1.js |
| prGcd | 32119 | 1 | — | 0480-tools-1.js |
| prQ | 32120 | 1 | — | 0480-tools-1.js |
| prQtext | 32121 | 1 | — | 0480-tools-1.js |
| prPoly | 32124 | 9 | — | 0480-tools-1.js |
| prMake | 32134 | 75 | — | 0480-tools-1.js |
| prSteps | 32210 | 1 | — | 0480-tools-1.js |
| prAsk | 32211 | 6 | — | 0480-tools-1.js |
| prAnswer | 32218 | 8 | — | 0480-tools-1.js |
| prParts | 32227 | 7 | — | 0480-tools-1.js |
| prJudge | 32235 | 23 | — | 0480-tools-1.js |
| prHint | 32259 | 11 | — | 0480-tools-1.js |
| prRedo | 32270 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32271 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32272 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32276 | 2 | — | 0480-tools-1.js |
| prIsIT | 32278 | 1 | — | 0480-tools-1.js |
| prSub | 32279 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32280 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32281 | 76 | — | 0480-tools-1.js |
| prAskIT | 32357 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32383 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32395 | 18 | — | 0480-tools-1.js |
| prHintIT | 32414 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32442 | 32 | — | 0480-tools-1.js |
| itGoName | 32590 | 6 | — | 0490-tools-2.js |
| itGo | 32596 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32601 | 23 | — | 0490-tools-2.js |
| openITIndex | 32624 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32638 | 13 | — | 0490-tools-2.js |
| prPrint | 32651 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32661 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32771 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32855 | 1 | — | 0490-tools-2.js |
| cardOf | 32864 | 1 | — | 0490-tools-2.js |
| levelName | 32865 | 1 | — | 0490-tools-2.js |
| openLearn | 32866 | 30 | — | 0490-tools-2.js |
| cardGraph | 32897 | 34 | — | 0490-tools-2.js |
| cardExample | 32934 | 18 | — | 0490-tools-2.js |
| cardSection | 32952 | 1 | — | 0490-tools-2.js |
| symLearned | 32969 | 1 | — | 0490-tools-2.js |
| symDictInto | 32970 | 26 | — | 0490-tools-2.js |
| symExample | 32998 | 5 | — | 0490-tools-2.js |
| symSlider | 33004 | 25 | — | 0490-tools-2.js |
| openSymCard | 33030 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33057 | 33 | — | 0490-tools-2.js |
| openCard | 33091 | 34 | — | 0490-tools-2.js |
| autoArgs | 33126 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33136 | 27 | — | 0490-tools-2.js |
| keyWhere | 33167 | 8 | — | 0490-tools-2.js |
| howShown | 33175 | 1 | — | 0490-tools-2.js |
| howGo | 33176 | 1 | — | 0490-tools-2.js |
| howRow | 33177 | 9 | — | 0490-tools-2.js |
| cardForLine | 33187 | 24 | — | 0490-tools-2.js |
| cardKeys | 33212 | 1 | — | 0490-tools-2.js |
| cardHow | 33217 | 7 | — | 0490-tools-2.js |
| lsE | 33225 | 1 | — | 0490-tools-2.js |
| lsS | 33226 | 1 | — | 0490-tools-2.js |
| lessonFill | 33237 | 10 | — | 0490-tools-2.js |
| prHow | 33248 | 1 | — | 0490-tools-2.js |
| unitSheet | 33251 | 10 | — | 0490-tools-2.js |
| newestLine | 33264 | 1 | — | 0490-tools-2.js |
| openToolId | 33265 | 1 | — | 0490-tools-2.js |
| open3dTry | 33266 | 7 | — | 0490-tools-2.js |
| needLine | 33273 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33274 | 36 | — | 0490-tools-2.js |
| openAppCard | 33310 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33329 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33334 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33342 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33354 | 8 | — | 0500-lists.js |
| openLists | 33362 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33372 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33431 | 2 | — | 0510-result-actions.js |
| copyActs | 33433 | 1 | — | 0510-result-actions.js |
| valueSheet | 33434 | 6 | — | 0510-result-actions.js |
| resultSheet | 33442 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33456 | 7 | — | 0510-result-actions.js |
| keepResult | 33468 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33635 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33837 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33874 | 10 | — | 0520-settings.js |
| fitBar | 33890 | 8 | — | 0520-settings.js |
| fitEntry | 33908 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33924 | 10 | — | 0520-settings.js |
| precisionSheet | 33935 | 14 | — | 0520-settings.js |
| cycle | 33949 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33975 | 5 | — | 0530-about.js |
| shareApp | 33981 | 6 | — | 0530-about.js |
| sendFeedback | 33989 | 9 | — | 0530-about.js |
| openAbout | 33998 | 51 | — | 0530-about.js |
| loadLicenses | 34050 | 10 | — | 0530-about.js |
| openLicenses | 34060 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34090 | 1 | — | 0540-pro.js |
| proPrompt | 34096 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34133 | 5 | — | 0540-pro.js |
| openTerms | 34141 | 1 | — | 0540-pro.js |
| cautionLine | 34147 | 4 | — | 0540-pro.js |
| joinSentences | 34152 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34157 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34169 | 1 | — | 0540-pro.js |
| PRO_LINE | 34171 | 24 | — | 0540-pro.js |
| PRO_INFO | 34196 | 32 | — | 0540-pro.js |
| proFeatures | 34232 | 7 | — | 0540-pro.js |
| proIco | 34262 | 6 | — | 0540-pro.js |
| freeFeatures | 34269 | 6 | — | 0540-pro.js |
| openPro | 34275 | 7 | — | 0540-pro.js |
| proStrip | 34286 | 18 | — | 0540-pro.js |
| fillPro | 34304 | 78 | — | 0540-pro.js |
| buyPro | 34382 | 4 | — | 0540-pro.js |
| restorePro | 34386 | 5 | — | 0540-pro.js |
| proChanged | 34392 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34408 | 30 | — | 0550-export.js |
| plainNumber | 34443 | 4 | — | 0550-export.js |
| clearHistImport | 34455 | 4 | histImport | 0550-export.js |
| importHistory | 34459 | 6 | histImport | 0550-export.js |
| csvContext | 34480 | 6 | — | 0550-export.js |
| readContext | 34486 | 13 | — | 0550-export.js |
| mapSnapshot | 34499 | 1 | — | 0550-export.js |
| fitFormOk | 34504 | 1 | — | 0550-export.js |
| histArith | 34510 | 28 | — | 0550-export.js |
| histValueOk | 34538 | 1 | — | 0550-export.js |
| histDec | 34546 | 1 | — | 0550-export.js |
| histKindCell | 34554 | 1 | — | 0550-export.js |
| histValueCell | 34561 | 1 | — | 0550-export.js |
| histSolFits | 34564 | 9 | — | 0550-export.js |
| histValueFits | 34576 | 21 | — | 0550-export.js |
| histToolFromFile | 34601 | 15 | — | 0550-export.js |
| histKeyExpr | 34617 | 1 | — | 0550-export.js |
| histFromComma | 34619 | 7 | — | 0550-export.js |
| histFromFile | 34630 | 6 | — | 0550-export.js |
| histExprFromFile | 34639 | 4 | — | 0550-export.js |
| histMinute | 34645 | 1 | — | 0550-export.js |
| histFileSame | 34658 | 23 | — | 0550-export.js |
| histAnswerKey | 34684 | 6 | — | 0550-export.js |
| histSameLine | 34693 | 2 | — | 0550-export.js |
| renumberRead | 34699 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34714 | 6 | — | 0550-export.js |
| parseHistoryFile | 34721 | 91 | — | 0550-export.js |
| histCsvKey | 34837 | 1 | — | 0550-export.js |
| readHistoryFile | 34846 | 85 | histPinned | 0550-export.js |
| historyFileText | 34935 | 1 | — | 0550-export.js |
| exportHistory | 34938 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34969 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34974 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34982 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34992 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34998 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35007 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35025 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35055 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35078 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35085 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35120 | 7 | — | 0570-back-pause.js |
| resetKeys | 35131 | 5 | — | 0570-back-pause.js |
| resetSheet | 35136 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35161 | 12 | — | 0570-back-pause.js |
| undoReady | 35175 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35179 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35181 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35184 | 7 | — | 0570-back-pause.js |
| resetAll | 35191 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35221 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35227 | 10 | — | 0570-back-pause.js |
| resetUndo | 35237 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35297 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35306 | 4 | — | 0570-back-pause.js |
| plainObj | 35310 | 1 | — | 0570-back-pause.js |
| keptInner | 35312 | 1 | — | 0570-back-pause.js |
| nameOk | 35314 | 1 | — | 0570-back-pause.js |
| textOk | 35315 | 1 | — | 0570-back-pause.js |
| defVarOk | 35316 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35317 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35320 | 2 | — | 0570-back-pause.js |
| backupValue | 35323 | 53 | — | 0570-back-pause.js |
| backupCheck | 35379 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35428 | 4 | — | 0570-back-pause.js |
| utf8Size | 35453 | 10 | — | 0570-back-pause.js |
| megabytes | 35463 | 1 | — | 0570-back-pause.js |
| groupedInt | 35464 | 1 | — | 0570-back-pause.js |
| backupOver | 35466 | 35 | — | 0570-back-pause.js |
| backupData | 35502 | 23 | — | 0570-back-pause.js |
| backupExport | 35525 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35562 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35576 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35594 | 13 | — | 0570-back-pause.js |
| backupArrived | 35608 | 7 | — | 0570-back-pause.js |
| backupSheet | 35616 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35646 | 12 | — | 0570-back-pause.js |
| backupApply | 35658 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35706 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35707 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35740 | 3 | — | 0580-boot.js |
| activeSkin | 35743 | 1 | — | 0580-boot.js |
| skinFace | 35745 | 6 | — | 0580-boot.js |
| openSettingAt | 35752 | 8 | — | 0580-boot.js |
| openThemes | 35761 | 5 | — | 0580-boot.js |
| closeSkinTip | 35771 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35772 | 21 | skinTip | 0580-boot.js |
| tellBars | 35796 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35806 | 7 | — | 0580-boot.js |
| addKeyHint | 35814 | 4 | — | 0580-boot.js |
| syncKeyHints | 35818 | 6 | — | 0580-boot.js |
| fitKeyHints | 35826 | 13 | — | 0580-boot.js |
| applyTheme | 35840 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35871 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35895 | 20 | — | 0580-boot.js |
| chooseLanguage | 35918 | 5 | — | 0580-boot.js |
| langAutoLabel | 35924 | 5 | — | 0580-boot.js |
| langAutoNote | 35929 | 1 | — | 0580-boot.js |
| setLanguage | 35930 | 25 | — | 0580-boot.js |
| boot | 35979 | 28 | — | 0580-boot.js |
| startupMark | 36012 | 8 | — | 0580-boot.js |
| startEngine | 36020 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
