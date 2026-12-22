# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,072、ページの関数の一番上の関数 1,576、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22427 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30198 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29236 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23802 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22171 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5073 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27099 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25223 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15993 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33631 | 202 | settings | 0520-settings.js |
| openPlot | 13150 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21257 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24441 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31907 | 191 | tools | 0480-tools-1.js |
| openWhole | 8693 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18580 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20251 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19342 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16216 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21049 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30935 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28837 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10965 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25530 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31665 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16781 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15738 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15493 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13827 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20723 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11127 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1531 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2521 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27329 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1403 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10429 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1538 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2027 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2262 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25703 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7840 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2486 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25831 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29110 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1535 | 45 | 2 | keepLine, releaseKept |
| histSel | 1511 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1540 | 7 | 2 | liveCell, liveCellOff |
| page | 1822 | 7 | 2 | setPage, settingsChanged |
| sugData | 12007 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35700 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1511 | 4 | 2 | closeNews, showNews |
| memory | 1513 | 4 | 2 | memAdd, memOp |
| fromBand | 1541 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5050 | 3 | 2 | commit, commitWork |
| stopping | 5050 | 3 | 2 | commit, commitWork |
| skinTip | 35765 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1511 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1540 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1611 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1539 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5050 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11467 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12007 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34447 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3089 | 11 | 1 | startEngine |
| ansNos | 1420 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2071 | 6 | 1 | foldKeys |
| dualKeys | 2027 | 5 | 1 | applyDualKeys |
| histTouching | 1554 | 4 | 1 | histTouchEnd |
| rpnKeys | 1980 | 4 | 1 | buildKeypad |
| digitsSeen | 26544 | 4 | 1 | digitsMark |
| histReveal | 1544 | 3 | 1 | revealHistLine |
| pinch | 1671 | 3 | 1 | bindPinch |
| engineName | 33960 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1539 | 2 | 1 | showPreview |
| progEl | 2199 | 2 | 1 | progBand |
| previewTimer | 3089 | 2 | 1 | exprChanged |
| busyTimer | 5050 | 2 | 1 | commitWork |
| flashTimer | 5344 | 2 | 1 | flashRecorded |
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
| timeLimit | 1310 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1328 | 14 | — | 0070-history.js |
| histLineCheck | 1368 | 16 | — | 0070-history.js |
| validAnsNo | 1384 | 1 | — | 0070-history.js |
| histNoOf | 1402 | 1 | — | 0070-history.js |
| numberLines | 1405 | 6 | histNo | 0070-history.js |
| ansSkip | 1419 | 1 | — | 0070-history.js |
| setAnsNos | 1428 | 4 | ansNos | 0070-history.js |
| ansOf | 1434 | 13 | — | 0070-history.js |
| ansFollowHistory | 1449 | 12 | — | 0070-history.js |
| ansNowIndex | 1462 | 6 | — | 0070-history.js |
| toAsk | 1483 | 1 | — | 0070-history.js |
| askUses | 1484 | 16 | — | 0070-history.js |
| saveHistoryNow | 1501 | 1 | — | 0070-history.js |
| trimHistory | 1504 | 6 | — | 0070-history.js |
| clip | 1516 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1565 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1571 | 1 | — | 0080-elements-1.js |
| histUser | 1572 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1573 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1599 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1614 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1625 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1647 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1653 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1672 | 1 | — | 0080-elements-1.js |
| pinchApply | 1675 | 9 | — | 0080-elements-1.js |
| freezeLong | 1688 | 9 | — | 0080-elements-1.js |
| thawLong | 1697 | 1 | — | 0080-elements-1.js |
| bindPinch | 1698 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1808 | 1 | — | 0080-elements-1.js |
| makeKey | 1847 | 44 | — | 0080-elements-1.js |
| bindPress | 1894 | 26 | — | 0080-elements-1.js |
| openVarPop | 1923 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1937 | 1 | — | 0080-elements-1.js |
| symPage | 1941 | 22 | — | 0080-elements-1.js |
| symFields | 1964 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1981 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2029 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2052 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2053 | 12 | — | 0080-elements-1.js |
| foldKeys | 2072 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2088 | 35 | — | 0080-elements-1.js |
| setPage | 2123 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2136 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2149 | 9 | — | 0080-elements-1.js |
| progOn | 2169 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2170 | 4 | — | 0080-elements-1.js |
| progType | 2175 | 7 | — | 0080-elements-1.js |
| progInt | 2183 | 5 | — | 0080-elements-1.js |
| progParts | 2188 | 11 | — | 0080-elements-1.js |
| progBand | 2200 | 10 | progEl | 0080-elements-1.js |
| progSave | 2210 | 1 | — | 0080-elements-1.js |
| rpnClean | 2226 | 9 | — | 0080-elements-1.js |
| rpnItem | 2236 | 8 | — | 0080-elements-1.js |
| rpnLine | 2245 | 1 | — | 0080-elements-1.js |
| rpnFill | 2247 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2254 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2261 | 1 | — | 0080-elements-1.js |
| rpnSave | 2263 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2264 | 1 | — | 0080-elements-1.js |
| rpnKey | 2268 | 7 | — | 0080-elements-1.js |
| rpnArg | 2278 | 14 | — | 0080-elements-1.js |
| rpnWork | 2295 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2305 | 1 | — | 0080-elements-1.js |
| rpnTake | 2306 | 15 | — | 0080-elements-1.js |
| rpnOp | 2321 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2346 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2357 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2368 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2374 | 7 | — | 0080-elements-1.js |
| rpnShown | 2385 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2398 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2429 | 6 | — | 0080-elements-1.js |
| progRefresh | 2436 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2441 | 37 | — | 0080-elements-1.js |
| offerUndo | 2487 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2492 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2510 | 8 | — | 0080-elements-1.js |
| tgt | 2522 | 1 | — | 0080-elements-1.js |
| targetChanged | 2523 | 1 | — | 0080-elements-1.js |
| boxSelected | 2525 | 1 | — | 0080-elements-1.js |
| insert | 2526 | 32 | — | 0080-elements-1.js |
| naturalKey | 2563 | 17 | — | 0080-elements-1.js |
| naturalMove | 2582 | 11 | — | 0080-elements-1.js |
| mlOn | 2600 | 1 | — | 0080-elements-1.js |
| mlLoad | 2601 | 10 | — | 0080-elements-1.js |
| mlSetup | 2612 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2641 | 1 | — | 0080-elements-1.js |
| mlFromField | 2644 | 12 | — | 0080-elements-1.js |
| mlChanged | 2657 | 12 | — | 0080-elements-1.js |
| mlTidy | 2672 | 5 | — | 0080-elements-1.js |
| mlWords | 2678 | 5 | — | 0080-elements-1.js |
| mlTeX | 2688 | 15 | — | 0080-elements-1.js |
| mlInsert | 2704 | 11 | — | 0080-elements-1.js |
| mlAction | 2716 | 9 | — | 0080-elements-1.js |
| action | 2725 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2815 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2933 | 14 | — | 0080-elements-1.js |
| autosize | 2947 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2969 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2976 | 15 | — | 0080-elements-1.js |
| revealX | 2991 | 15 | — | 0080-elements-1.js |
| focusExpr | 3006 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3024 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3056 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3072 | 7 | — | 0090-elements-2.js |
| normalizeField | 3079 | 7 | — | 0090-elements-2.js |
| noteField | 3096 | 9 | — | 0090-elements-2.js |
| stepField | 3105 | 13 | — | 0090-elements-2.js |
| syncTyping | 3120 | 1 | — | 0090-elements-2.js |
| exprChanged | 3121 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3142 | 1 | — | 0090-elements-2.js |
| updateMathView | 3146 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3176 | 8 | — | 0090-elements-2.js |
| mathMarks | 3187 | 9 | — | 0090-elements-2.js |
| naturalSource | 3199 | 8 | — | 0090-elements-2.js |
| revealAt | 3207 | 10 | — | 0090-elements-2.js |
| revealIn | 3218 | 5 | — | 0090-elements-2.js |
| inputNotes | 3255 | 84 | — | 0090-elements-2.js |
| withNotes | 3340 | 10 | — | 0090-elements-2.js |
| previewFor | 3352 | 25 | — | 0090-elements-2.js |
| runPreview | 3377 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3414 | 16 | — | 0090-elements-2.js |
| shownText | 3431 | 6 | — | 0090-elements-2.js |
| displayResult | 3437 | 6 | — | 0090-elements-2.js |
| copyResultText | 3445 | 5 | — | 0090-elements-2.js |
| latexOf | 3453 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3487 | 20 | — | 0090-elements-2.js |
| ungroupText | 3509 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3515 | 4 | — | 0090-elements-2.js |
| resultText | 3519 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3530 | 40 | — | 0090-elements-2.js |
| supText | 3583 | 1 | — | 0090-elements-2.js |
| topApprox | 3585 | 13 | — | 0090-elements-2.js |
| resultLines | 3599 | 7 | — | 0090-elements-2.js |
| hasUnits | 3607 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3612 | 7 | — | 0090-elements-2.js |
| numberNodes | 3622 | 41 | — | 0090-elements-2.js |
| plainInto | 3664 | 13 | — | 0090-elements-2.js |
| groupText | 3683 | 14 | — | 0090-elements-2.js |
| mathWords | 3701 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3765 | 8 | — | 0090-elements-2.js |
| mjLoad | 3779 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3799 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3836 | 7 | — | 0090-elements-2.js |
| showResult | 3843 | 20 | — | 0090-elements-2.js |
| fitLines | 3865 | 27 | — | 0090-elements-2.js |
| mathResult | 3898 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4038 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4039 | 6 | — | 0090-elements-2.js |
| endsOpen | 4046 | 1 | — | 0090-elements-2.js |
| localMessage | 4047 | 13 | — | 0090-elements-2.js |
| sayable | 4068 | 1 | — | 0090-elements-2.js |
| POLE | 4069 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4070 | 1 | — | 0090-elements-2.js |
| typedCall | 4072 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4083 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4096 | 1 | — | 0100-giac-1.js |
| casKind | 4097 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4116 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4128 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4138 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4148 | 10 | — | 0100-giac-1.js |
| casHint | 4159 | 13 | — | 0100-giac-1.js |
| casLoad | 4175 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4179 | 9 | — | 0100-giac-1.js |
| casFailText | 4190 | 1 | — | 0100-giac-1.js |
| casPlain | 4197 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4198 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4203 | 6 | — | 0100-giac-1.js |
| casSame | 4211 | 5 | — | 0100-giac-1.js |
| casNum | 4232 | 6 | — | 0100-giac-1.js |
| casClose | 4240 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4245 | 1 | — | 0100-giac-1.js |
| listOf | 4246 | 1 | — | 0100-giac-1.js |
| casCheck | 4247 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4355 | 5 | — | 0100-giac-1.js |
| casDefinite | 4365 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4417 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4449 | 23 | — | 0100-giac-1.js |
| topSplit | 4473 | 9 | — | 0100-giac-1.js |
| casAngled | 4488 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4494 | 12 | — | 0100-giac-1.js |
| casTry | 4506 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4641 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4660 | 65 | — | 0100-giac-1.js |
| topArgs | 4726 | 10 | — | 0100-giac-1.js |
| engineForm | 4740 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4741 | 77 | — | 0100-giac-1.js |
| exactAgain | 4829 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4840 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4877 | 15 | — | 0100-giac-1.js |
| quantityName | 4892 | 1 | — | 0100-giac-1.js |
| dimText | 4894 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4906 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4911 | 25 | — | 0100-giac-1.js |
| showPreview | 4944 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4956 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4957 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4958 | 36 | — | 0100-giac-1.js |
| inchHint | 4997 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5008 | 1 | — | 0100-giac-1.js |
| symbolNote | 5011 | 20 | — | 0100-giac-1.js |
| inchNote | 5031 | 11 | — | 0100-giac-1.js |
| cutMessage | 5043 | 6 | — | 0100-giac-1.js |
| commit | 5061 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5073 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5338 | 1 | — | 0100-giac-1.js |
| keptStale | 5339 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5341 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5345 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5352 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5396 | 19 | — | 0100-giac-1.js |
| releaseKept | 5417 | 31 | kept | 0100-giac-1.js |
| keptCut | 5453 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5501 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5524 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5534 | 16 | — | 0100-giac-1.js |
| definitionMade | 5550 | 27 | — | 0100-giac-1.js |
| setInput | 5577 | 8 | — | 0100-giac-1.js |
| hasAns | 5591 | 1 | — | 0110-giac-2.js |
| ansResolved | 5592 | 13 | — | 0110-giac-2.js |
| ansAgain | 5610 | 22 | ansLater | 0110-giac-2.js |
| announce | 5655 | 7 | — | 0110-giac-2.js |
| formBoxes | 5688 | 1 | — | 0110-giac-2.js |
| cfRow | 5690 | 1 | — | 0110-giac-2.js |
| cfCol | 5691 | 1 | — | 0110-giac-2.js |
| cfOp | 5692 | 1 | — | 0110-giac-2.js |
| cfBig | 5693 | 1 | — | 0110-giac-2.js |
| cfT | 5694 | 1 | — | 0110-giac-2.js |
| cfLbl | 5695 | 1 | — | 0110-giac-2.js |
| textWidth | 5795 | 1 | — | 0110-giac-2.js |
| cfTeX | 5797 | 1 | — | 0110-giac-2.js |
| renderTeX | 5798 | 4 | — | 0110-giac-2.js |
| scanBox | 5806 | 11 | — | 0110-giac-2.js |
| boxText | 5818 | 5 | — | 0110-giac-2.js |
| isName | 5823 | 1 | — | 0110-giac-2.js |
| asUnknown | 5826 | 5 | — | 0110-giac-2.js |
| formUnknown | 5834 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5836 | 9 | — | 0110-giac-2.js |
| formVar | 5846 | 5 | — | 0110-giac-2.js |
| formValue | 5851 | 10 | — | 0110-giac-2.js |
| eqNames | 5862 | 4 | — | 0110-giac-2.js |
| countEq | 5866 | 1 | — | 0110-giac-2.js |
| formProblems | 5868 | 36 | — | 0110-giac-2.js |
| formMissing | 5905 | 9 | — | 0110-giac-2.js |
| openForm | 5915 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6036 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6098 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6122 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6172 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6176 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6211 | 7 | — | 0110-giac-2.js |
| showCellPos | 6218 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6223 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6251 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6261 | 1 | — | 0110-giac-2.js |
| buildEquations | 6262 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6296 | 2 | — | 0110-giac-2.js |
| removeEquation | 6298 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6309 | 6 | — | 0110-giac-2.js |
| eqSide | 6316 | 5 | — | 0110-giac-2.js |
| solveExpr | 6321 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6335 | 4 | — | 0110-giac-2.js |
| closeForm | 6339 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6351 | 4 | — | 0110-giac-2.js |
| focusBox | 6358 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6367 | 11 | — | 0110-giac-2.js |
| formEnter | 6381 | 17 | — | 0110-giac-2.js |
| formChanged | 6398 | 63 | — | 0110-giac-2.js |
| revealResult | 6465 | 14 | — | 0110-giac-2.js |
| formInsert | 6480 | 17 | — | 0110-giac-2.js |
| formCalculate | 6497 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6530 | 8 | — | 0110-giac-2.js |
| formRestore | 6538 | 8 | — | 0110-giac-2.js |
| formRemember | 6547 | 19 | — | 0110-giac-2.js |
| keepDraft | 6569 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6574 | 5 | — | 0110-giac-2.js |
| formStep | 6580 | 14 | — | 0110-giac-2.js |
| formClear | 6594 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6605 | 23 | — | 0110-giac-2.js |
| matrixCells | 6629 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6639 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6652 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6669 | 11 | — | 0110-giac-2.js |
| pasteValue | 6682 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6690 | 10 | — | 0110-giac-2.js |
| pastedValues | 6701 | 12 | — | 0110-giac-2.js |
| pasteText | 6715 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6721 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6788 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6797 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6826 | 27 | — | 0110-giac-2.js |
| parseBlock | 6853 | 17 | — | 0110-giac-2.js |
| formPaste | 6870 | 42 | — | 0110-giac-2.js |
| splitTop | 6914 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6925 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6968 | 8 | — | 0110-giac-2.js |
| hasX | 6982 | 1 | — | 0110-giac-2.js |
| hasVar | 6983 | 1 | — | 0110-giac-2.js |
| r6 | 6984 | 1 | — | 0110-giac-2.js |
| eqVars | 6985 | 4 | — | 0110-giac-2.js |
| formGraphable | 6989 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7009 | 11 | — | 0110-giac-2.js |
| around | 7020 | 1 | — | 0110-giac-2.js |
| pairText | 7021 | 1 | — | 0110-giac-2.js |
| formGraph | 7022 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7106 | 11 | — | 0120-giac-3.js |
| plotSystem | 7118 | 15 | — | 0120-giac-3.js |
| matrixRows | 7144 | 15 | — | 0120-giac-3.js |
| graphRoute | 7159 | 32 | — | 0120-giac-3.js |
| graphOf | 7191 | 23 | — | 0120-giac-3.js |
| graphLabel | 7215 | 2 | — | 0120-giac-3.js |
| plottable | 7222 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7231 | 1 | — | 0120-giac-3.js |
| beforeClose | 7233 | 4 | — | 0120-giac-3.js |
| selectBox | 7239 | 17 | — | 0120-giac-3.js |
| firstPart | 7258 | 5 | — | 0120-giac-3.js |
| referenceParts | 7276 | 1 | — | 0120-giac-3.js |
| referenceText | 7277 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7278 | 1 | — | 0120-giac-3.js |
| lineRefs | 7280 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7281 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7303 | 16 | — | 0120-giac-3.js |
| rowValue | 7324 | 7 | — | 0120-giac-3.js |
| insertText | 7334 | 7 | — | 0120-giac-3.js |
| wrapValue | 7341 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7355 | 7 | — | 0120-giac-3.js |
| roundHowText | 7363 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7369 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7394 | 4 | — | 0120-giac-3.js |
| halfUlp | 7399 | 5 | — | 0120-giac-3.js |
| keptValue | 7411 | 7 | — | 0120-giac-3.js |
| applyUnc | 7420 | 10 | — | 0120-giac-3.js |
| settlePM | 7434 | 1 | — | 0120-giac-3.js |
| settleUnc | 7439 | 21 | — | 0120-giac-3.js |
| pmRight | 7478 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7479 | 1 | — | 0120-giac-3.js |
| lossKind | 7480 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7495 | 1 | — | 0120-giac-3.js |
| lossFound | 7498 | 17 | — | 0120-giac-3.js |
| settleLoss | 7517 | 31 | — | 0120-giac-3.js |
| lossPreview | 7550 | 6 | — | 0120-giac-3.js |
| decParts | 7558 | 6 | — | 0120-giac-3.js |
| sigDigits | 7565 | 1 | — | 0120-giac-3.js |
| roundSig | 7567 | 12 | — | 0120-giac-3.js |
| decAgree | 7580 | 7 | — | 0120-giac-3.js |
| curPrecision | 7588 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7592 | 1 | — | 0120-giac-3.js |
| ansBack | 7608 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7627 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7630 | 1 | — | 0120-giac-3.js |
| bigTried | 7631 | 1 | — | 0120-giac-3.js |
| hpGet | 7632 | 1 | — | 0120-giac-3.js |
| selUnc | 7636 | 5 | — | 0120-giac-3.js |
| lineUsable | 7642 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7644 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7648 | 5 | — | 0120-giac-3.js |
| refApprox | 7654 | 10 | — | 0120-giac-3.js |
| refineRefs | 7668 | 30 | — | 0120-giac-3.js |
| lineAgain | 7703 | 1 | — | 0120-giac-3.js |
| bigExact | 7704 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7746 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7758 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7764 | 4 | — | 0120-giac-3.js |
| insertResult | 7769 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7807 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7816 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7818 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7824 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7825 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7833 | 1 | — | 0120-giac-3.js |
| renderHistory | 7841 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7880 | 4 | — | 0120-giac-3.js |
| drawOlder | 7884 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7899 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7903 | 12 | — | 0120-giac-3.js |
| historyItem | 7916 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7979 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8005 | 16 | — | 0120-giac-3.js |
| oneItems | 8026 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8027 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8028 | 11 | — | 0120-giac-3.js |
| oneLines | 8039 | 14 | — | 0120-giac-3.js |
| edgeFade | 8055 | 6 | — | 0120-giac-3.js |
| fadeSel | 8065 | 1 | — | 0120-giac-3.js |
| fadesIn | 8066 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8079 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8088 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8114 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8165 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8166 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8174 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8208 | 89 | — | 0120-giac-3.js |
| functionOfX | 8300 | 8 | — | 0120-giac-3.js |
| outerParens | 8309 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8328 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8387 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8397 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8407 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8420 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8424 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8436 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8447 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8450 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8470 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8476 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8477 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8484 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8513 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8514 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8518 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8538 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8651 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8693 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8882 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8947 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8979 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8999 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10111 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10123 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10146 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10149 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10153 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10170 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10171 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10183 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10194 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10256 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10295 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10413 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10455 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10462 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10463 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10476 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10477 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10478 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10484 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10510 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10518 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10584 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10626 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10635 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10644 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10653 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10663 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10677 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10693 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10698 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10710 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10711 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10712 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10714 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10717 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10724 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10736 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10737 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10739 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10748 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10751 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10762 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10763 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10780 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10795 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10796 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10798 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10845 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10863 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10871 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10892 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10893 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10904 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10917 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10951 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10965 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11119 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11128 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11146 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11155 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11176 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11182 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11203 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11209 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11219 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11234 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11266 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11271 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11310 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11329 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11373 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11440 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11448 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11468 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11473 | 14 | — | 0160-examples.js |
| runStarter | 11487 | 6 | nextOpts | 0160-examples.js |
| useExample | 11637 | 5 | — | 0160-examples.js |
| openExamples | 11642 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11676 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11711 | 7 | — | 0170-catalogs.js |
| catName | 11755 | 1 | — | 0170-catalogs.js |
| openCatalog | 11874 | 73 | — | 0170-catalogs.js |
| catalogRow | 11947 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11980 | 11 | — | 0170-catalogs.js |
| useItem | 11991 | 5 | — | 0170-catalogs.js |
| unitText | 12033 | 5 | — | 0170-catalogs.js |
| loadSugData | 12038 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12045 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12073 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12089 | 15 | — | 0170-catalogs.js |
| unitsIn | 12106 | 14 | — | 0170-catalogs.js |
| unitNote | 12120 | 1 | — | 0170-catalogs.js |
| conversionChips | 12122 | 13 | — | 0170-catalogs.js |
| nameChips | 12137 | 40 | — | 0170-catalogs.js |
| unitCategory | 12178 | 4 | — | 0170-catalogs.js |
| showSuggest | 12182 | 11 | — | 0170-catalogs.js |
| applySuggest | 12194 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12215 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12257 | 62 | — | 0170-catalogs.js |
| argContext | 12324 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12342 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12378 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12406 | 1 | — | 0180-plot.js |
| topParts | 12408 | 12 | — | 0180-plot.js |
| topEquals | 12421 | 9 | — | 0180-plot.js |
| lineItems | 12433 | 28 | — | 0180-plot.js |
| equal2dKey | 12465 | 1 | — | 0180-plot.js |
| equal2dFor | 12466 | 9 | — | 0180-plot.js |
| plotItems | 12475 | 7 | — | 0180-plot.js |
| itemDefines | 12485 | 1 | — | 0180-plot.js |
| boxKind | 12499 | 1 | — | 0180-plot.js |
| tRange | 12501 | 1 | — | 0180-plot.js |
| sampleCurve | 12503 | 27 | — | 0180-plot.js |
| marchCells | 12532 | 48 | — | 0180-plot.js |
| gridAxis | 12580 | 1 | — | 0180-plot.js |
| computeImplicit | 12582 | 50 | — | 0180-plot.js |
| implicitWindow | 12633 | 8 | — | 0180-plot.js |
| shownExpr | 12644 | 1 | — | 0180-plot.js |
| setItems | 12645 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12685 | 1 | — | 0190-sliders.js |
| sliderLetters | 12687 | 13 | — | 0190-sliders.js |
| withSliders | 12701 | 4 | — | 0190-sliders.js |
| sliderOf | 12708 | 9 | — | 0190-sliders.js |
| sliderSet | 12717 | 5 | — | 0190-sliders.js |
| sliderNum | 12723 | 5 | — | 0190-sliders.js |
| sliderValues | 12728 | 5 | — | 0190-sliders.js |
| sliderShown | 12733 | 1 | — | 0190-sliders.js |
| sliderBox | 12736 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12862 | 22 | — | 0190-sliders.js |
| sliderGif | 12886 | 39 | — | 0190-sliders.js |
| frameWithBand | 12926 | 12 | — | 0190-sliders.js |
| closedCurve | 12940 | 6 | — | 0190-sliders.js |
| selfCrossings | 12952 | 35 | — | 0190-sliders.js |
| crossesItself | 12987 | 38 | — | 0190-sliders.js |
| overlapShare | 13028 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13064 | 1 | — | 0190-sliders.js |
| curveValue | 13065 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13079 | 23 | — | 0190-sliders.js |
| computeCurves | 13102 | 9 | — | 0190-sliders.js |
| curvesBox | 13112 | 8 | — | 0190-sliders.js |
| drawCurves | 13120 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13140 | 10 | — | 0190-sliders.js |
| openPlot | 13150 | 197 | — | 0190-sliders.js |
| openPlotWith | 13355 | 30 | — | 0190-sliders.js |
| askEngine | 13391 | 4 | — | 0190-sliders.js |
| numValue | 13399 | 4 | — | 0190-sliders.js |
| exactText | 13404 | 4 | — | 0190-sliders.js |
| applyPending | 13409 | 45 | — | 0190-sliders.js |
| compute | 13454 | 92 | — | 0190-sliders.js |
| autoView | 13546 | 50 | — | 0190-sliders.js |
| ctlRoom | 13597 | 4 | — | 0190-sliders.js |
| withoutRoom | 13602 | 5 | — | 0190-sliders.js |
| gifRoom | 13608 | 5 | — | 0190-sliders.js |
| niceStep | 13613 | 6 | — | 0190-sliders.js |
| engineNum | 13620 | 3 | — | 0190-sliders.js |
| fmt | 13624 | 7 | — | 0190-sliders.js |
| gridValues | 13633 | 8 | — | 0190-sliders.js |
| viewOk | 13642 | 4 | — | 0190-sliders.js |
| draw | 13646 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13757 | 27 | — | 0190-sliders.js |
| shortValue | 13786 | 10 | — | 0190-sliders.js |
| zoom | 13796 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13827 | 134 | — | 0190-sliders.js |
| showPoint | 13961 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13987 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14036 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14037 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14042 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14058 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14062 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14063 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14078 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14105 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14115 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14136 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14188 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14192 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14195 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14204 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14215 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14226 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14237 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14261 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14274 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14295 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14302 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14309 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14328 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14346 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14348 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14361 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14390 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14395 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14408 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14416 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14418 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14437 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14460 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14466 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14474 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14493 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14524 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14536 | 13 | — | 0220-only-where-the-functions.js |
| rangeNums | 14550 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14557 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14558 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14560 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14561 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14568 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14586 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14613 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14681 | 56 | — | 0230-area.js |
| syncAreaBox | 14738 | 8 | — | 0230-area.js |
| setAreaOpen | 14748 | 11 | — | 0230-area.js |
| revToggled | 14761 | 11 | — | 0230-area.js |
| revFailed | 14780 | 6 | — | 0230-area.js |
| revLit | 14786 | 1 | — | 0230-area.js |
| revTo3d | 14787 | 25 | — | 0230-area.js |
| revHint | 14814 | 5 | — | 0230-area.js |
| revReady | 14821 | 7 | — | 0230-area.js |
| buildShapes | 14832 | 27 | — | 0230-area.js |
| buildShapes2d | 14859 | 1 | — | 0230-area.js |
| drawShape2d | 14862 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14873 | 19 | — | 0230-area.js |
| areaG | 14892 | 1 | — | 0230-area.js |
| areaTyped | 14896 | 1 | — | 0230-area.js |
| areaPairChanged | 14897 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14964 | 16 | — | 0230-area.js |
| findCrossings | 14982 | 32 | — | 0230-area.js |
| niceNumber | 15016 | 14 | — | 0230-area.js |
| short | 15030 | 1 | — | 0230-area.js |
| numberPart | 15032 | 4 | — | 0230-area.js |
| splitRoots | 15037 | 8 | — | 0230-area.js |
| computeArea | 15048 | 10 | — | 0230-area.js |
| areaKey | 15059 | 4 | — | 0230-area.js |
| showAreaMode | 15063 | 7 | — | 0230-area.js |
| setAreaMode | 15070 | 11 | — | 0230-area.js |
| revealArea | 15082 | 9 | — | 0230-area.js |
| computeAreaOnly | 15092 | 72 | — | 0230-area.js |
| numberPartVec | 15164 | 1 | — | 0230-area.js |
| seriesY | 15167 | 11 | — | 0230-area.js |
| drawArea | 15178 | 88 | — | 0230-area.js |
| fmtK | 15267 | 5 | — | 0230-area.js |
| revState | 15273 | 4 | — | 0230-area.js |
| revUndoable | 15277 | 12 | — | 0230-area.js |
| revRestore | 15289 | 7 | — | 0230-area.js |
| revOpen | 15297 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15316 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15317 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15319 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15324 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15336 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15339 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15353 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15387 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15394 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15402 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15422 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15432 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15436 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15491 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15493 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15631 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15658 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15738 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15882 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15914 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15927 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15943 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15944 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15946 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15958 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15971 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15978 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15982 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15993 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16199 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16216 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16382 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16400 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16403 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16427 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16447 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16454 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16479 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16492 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16558 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16672 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16707 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16720 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16750 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16772 | 1 | — | 0260-volume.js |
| shapeTo3d | 16774 | 7 | — | 0260-volume.js |
| buildVolume3d | 16781 | 143 | — | 0260-volume.js |
| volumeAuto | 16926 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16938 | 6 | — | 0260-volume.js |
| drawSphere | 16946 | 25 | — | 0260-volume.js |
| clearVolume | 16972 | 8 | — | 0260-volume.js |
| setVolumeShade | 16982 | 15 | — | 0260-volume.js |
| solidNow | 17005 | 7 | — | 0260-volume.js |
| showSolidValues | 17012 | 17 | — | 0260-volume.js |
| solidRefresh | 17030 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17035 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17042 | 30 | — | 0260-volume.js |
| volumeSetup | 17073 | 10 | — | 0260-volume.js |
| realRegion | 17093 | 10 | — | 0260-volume.js |
| findRealRegion | 17103 | 58 | — | 0260-volume.js |
| signChanges | 17162 | 9 | — | 0260-volume.js |
| polar | 17171 | 1 | — | 0260-volume.js |
| regionExpr | 17174 | 6 | — | 0260-volume.js |
| regionNumeric | 17182 | 10 | — | 0260-volume.js |
| regionDigits | 17193 | 1 | — | 0260-volume.js |
| regionExact | 17199 | 1 | — | 0260-volume.js |
| regionIntegral | 17202 | 9 | — | 0260-volume.js |
| aboutValue | 17212 | 1 | — | 0260-volume.js |
| computeVolume | 17215 | 32 | — | 0260-volume.js |
| encOffer | 17250 | 9 | — | 0260-volume.js |
| computeSurface | 17261 | 64 | — | 0260-volume.js |
| encD | 17348 | 1 | — | 0260-volume.js |
| encGrid | 17350 | 5 | — | 0260-volume.js |
| encParts | 17356 | 22 | — | 0260-volume.js |
| encEdge | 17380 | 14 | — | 0260-volume.js |
| nearSimples | 17395 | 12 | — | 0260-volume.js |
| nearSimple | 17407 | 1 | — | 0260-volume.js |
| shiftSq | 17409 | 1 | — | 0260-volume.js |
| encValues | 17411 | 1 | — | 0260-volume.js |
| encRound | 17413 | 39 | — | 0260-volume.js |
| encRect | 17454 | 33 | — | 0260-volume.js |
| encSum | 17489 | 28 | — | 0260-volume.js |
| encNumeric | 17519 | 6 | — | 0260-volume.js |
| encText | 17526 | 12 | — | 0260-volume.js |
| encExpr | 17540 | 13 | — | 0260-volume.js |
| encIntegral | 17555 | 20 | — | 0260-volume.js |
| encRegion | 17578 | 34 | — | 0260-volume.js |
| computeEnclosed | 17613 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17703 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17704 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17718 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17735 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17737 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17836 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17908 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17925 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17925 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17927 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17934 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17949 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17957 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17963 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17997 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18007 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18019 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18103 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18109 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18127 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18200 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18202 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18211 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18236 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18267 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18333 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18353 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18366 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18377 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18378 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18384 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18434 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18435 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18441 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18465 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18474 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18505 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18512 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18515 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18522 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18540 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18544 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18567 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18574 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18579 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18580 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18760 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18773 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18823 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18831 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18847 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18881 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18899 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18900 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18907 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18913 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18925 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18930 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18945 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18964 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18985 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19035 | 10 | — | 0290-3d-plot-1.js |
| labText | 19046 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19049 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19050 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19061 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19076 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19081 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19100 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19115 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19144 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19146 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19148 | 1 | — | 0290-3d-plot-1.js |
| digits | 19150 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19160 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19164 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19171 | 29 | — | 0290-3d-plot-1.js |
| digText | 19201 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19210 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19212 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19214 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19218 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19230 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19310 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19319 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19335 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19342 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19511 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19538 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19567 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19588 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19600 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19613 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19626 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19686 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19689 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19718 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19796 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19827 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19869 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19915 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19922 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19928 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19937 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19942 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19948 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19949 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19950 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19954 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19955 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19956 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19964 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20016 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20040 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20097 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20127 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20158 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20182 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20189 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20244 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20251 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20462 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20481 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20524 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20527 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20528 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20530 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20534 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20540 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20655 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20703 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20723 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20858 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20871 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20928 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21049 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21214 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21257 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21457 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21478 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21480 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21491 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21510 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21541 | 1 | — | 0310-3d-plot-3.js |
| pp | 21543 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21546 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21553 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21563 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21570 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21608 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21648 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21656 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21663 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21693 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21695 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21702 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21719 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21733 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21808 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21923 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21993 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22022 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22075 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22100 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22159 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22171 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22423 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22427 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23210 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23223 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23244 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23275 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23495 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23496 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23498 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23507 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23508 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23510 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23513 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23514 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23520 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23531 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23532 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23545 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23578 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23592 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23612 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23635 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23659 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23680 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23695 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23715 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23740 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23750 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23773 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23802 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24326 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24332 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24334 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24353 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24411 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24415 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24421 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24429 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24441 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24643 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24646 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24649 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24650 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24651 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24677 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24684 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24696 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24705 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24725 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24748 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24754 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24758 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24777 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24815 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24859 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24893 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24895 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24896 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24902 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24904 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24916 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24929 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24941 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24952 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24971 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24984 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25006 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25013 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25025 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25030 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25075 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25103 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25118 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25155 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25223 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25434 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25459 | 14 | — | 0380-user-definitions.js |
| noteNames | 25474 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25490 | 26 | — | 0380-user-definitions.js |
| renameDef | 25520 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25529 | 1 | — | 0380-user-definitions.js |
| openDefs | 25530 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25677 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25685 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25704 | 9 | — | 0390-exchange-rates.js |
| openRates | 25713 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25747 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25757 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25758 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25767 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25778 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25788 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25832 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25852 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25863 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25876 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25889 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25890 | 28 | — | 0400-history-search-selection.js |
| selKey | 25923 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25924 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25948 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25973 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25981 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26009 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26017 | 12 | — | 0400-history-search-selection.js |
| selMore | 26029 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26102 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26107 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26119 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26120 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26136 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26145 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26170 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26195 | 12 | — | 0410-memory-keys.js |
| showMemory | 26207 | 6 | — | 0410-memory-keys.js |
| memOp | 26219 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26236 | 3 | — | 0410-memory-keys.js |
| memAdd | 26239 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26289 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26306 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26316 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26322 | 5 | — | 0420-what-is-new.js |
| closeNews | 26329 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26330 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26375 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26398 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26399 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26402 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26413 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26415 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26444 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26454 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26459 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26468 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26518 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26520 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26536 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26545 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26554 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26572 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26594 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26612 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26621 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26638 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26641 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26647 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26656 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26677 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26700 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26721 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26722 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26736 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26742 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26748 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26763 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26867 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26874 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26902 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26908 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26917 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26924 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26933 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26938 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26943 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26944 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26945 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26954 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26959 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26970 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26977 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27001 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27004 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27021 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27052 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27059 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27062 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27065 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27069 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27080 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27099 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27314 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27332 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27334 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27342 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27345 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27354 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27361 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27368 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27396 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27397 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27401 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27413 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27427 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27489 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27522 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27611 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27624 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27657 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27720 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27722 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27758 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27765 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27767 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27768 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27770 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27770 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27773 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27775 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27776 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27779 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27783 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27783 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27785 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27786 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27787 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27789 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27791 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27804 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27810 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27813 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27814 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27818 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27879 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27889 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27899 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28002 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28077 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28127 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28200 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28240 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28245 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28251 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28309 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28318 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28338 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28339 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28340 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28342 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28345 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28346 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28392 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28407 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28411 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28417 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28423 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28469 | 1 | — | 0450-conversion.js |
| fuelFrom | 28470 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28473 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28492 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28494 | 5 | — | 0460-statistics-1.js |
| statNum | 28500 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28515 | 5 | — | 0460-statistics-1.js |
| statVal | 28524 | 4 | — | 0460-statistics-1.js |
| statPlain | 28536 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28547 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28559 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28571 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28584 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28591 | 4 | — | 0460-statistics-1.js |
| statMedian | 28601 | 1 | — | 0460-statistics-1.js |
| statSum | 28605 | 5 | — | 0460-statistics-1.js |
| statOne | 28611 | 17 | — | 0460-statistics-1.js |
| allSame | 28631 | 1 | — | 0460-statistics-1.js |
| statLine | 28634 | 17 | — | 0460-statistics-1.js |
| statR2 | 28653 | 10 | — | 0460-statistics-1.js |
| statModels | 28664 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28783 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28793 | 14 | — | 0460-statistics-1.js |
| slipKey | 28835 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28837 | 155 | — | 0460-statistics-1.js |
| importDecode | 29007 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29024 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29045 | 7 | — | 0460-statistics-1.js |
| importParse | 29053 | 33 | — | 0460-statistics-1.js |
| importFailText | 29086 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29097 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29112 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29187 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29211 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29217 | 2 | — | 0460-statistics-1.js |
| noteWord | 29220 | 1 | — | 0460-statistics-1.js |
| noteUses | 29222 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29236 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29903 | 9 | — | 0460-statistics-1.js |
| DISTS | 29913 | 7 | — | 0460-statistics-1.js |
| distCheck | 29922 | 7 | — | 0460-statistics-1.js |
| distPdf | 29930 | 14 | — | 0460-statistics-1.js |
| distMoments | 29965 | 7 | — | 0470-statistics-2.js |
| distRange | 29972 | 8 | — | 0470-statistics-2.js |
| distExpr | 29986 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30003 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30046 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30074 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30090 | 8 | — | 0470-statistics-2.js |
| tickNum | 30098 | 1 | — | 0470-statistics-2.js |
| binStep | 30102 | 10 | — | 0470-statistics-2.js |
| statPoly | 30113 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30134 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30136 | 1 | — | 0470-statistics-2.js |
| statsNow | 30142 | 1 | — | 0470-statistics-2.js |
| statsWith | 30149 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30161 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30184 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30198 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30935 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31300 | 1 | — | 0480-tools-1.js |
| toolMatches | 31301 | 6 | — | 0480-tools-1.js |
| toolTexts | 31312 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31325 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31334 | 4 | — | 0480-tools-1.js |
| toolMoment | 31343 | 1 | — | 0480-tools-1.js |
| toolCopy | 31344 | 1 | — | 0480-tools-1.js |
| toolKeep | 31345 | 1 | — | 0480-tools-1.js |
| toolMemo | 31347 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31348 | 1 | — | 0480-tools-1.js |
| itApi | 31349 | 8 | — | 0480-tools-1.js |
| loadCAD | 31358 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31364 | 4 | — | 0480-tools-1.js |
| cadApi | 31368 | 12 | — | 0480-tools-1.js |
| openCAD | 31380 | 4 | — | 0480-tools-1.js |
| pickCad | 31386 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31411 | 8 | — | 0480-tools-1.js |
| cadArrived | 31419 | 26 | — | 0480-tools-1.js |
| loadAR | 31446 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31449 | 4 | — | 0480-tools-1.js |
| arApi | 31455 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31462 | 3 | — | 0480-tools-1.js |
| loadTech | 31468 | 4 | — | 0480-tools-1.js |
| jsonOf | 31472 | 1 | — | 0480-tools-1.js |
| techApi | 31473 | 23 | — | 0480-tools-1.js |
| openTech | 31496 | 3 | — | 0480-tools-1.js |
| addToolLine | 31501 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31514 | 1 | — | 0480-tools-1.js |
| itKindOf | 31519 | 15 | — | 0480-tools-1.js |
| itWork | 31534 | 4 | — | 0480-tools-1.js |
| itPreview | 31539 | 8 | — | 0480-tools-1.js |
| itCommit | 31548 | 8 | — | 0480-tools-1.js |
| updateItBand | 31559 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31575 | 3 | — | 0480-tools-1.js |
| useTool | 31578 | 11 | — | 0480-tools-1.js |
| toolRow | 31589 | 5 | — | 0480-tools-1.js |
| openTools | 31594 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31637 | 2 | — | 0480-tools-1.js |
| PV | 31640 | 23 | — | 0480-tools-1.js |
| PHYS | 31665 | 144 | — | 0480-tools-1.js |
| sigDigits | 31810 | 8 | — | 0480-tools-1.js |
| sigRound | 31820 | 13 | — | 0480-tools-1.js |
| unitShow | 31834 | 1 | — | 0480-tools-1.js |
| supNum | 31835 | 1 | — | 0480-tools-1.js |
| unitDim | 31838 | 8 | — | 0480-tools-1.js |
| physValue | 31848 | 11 | — | 0480-tools-1.js |
| physParse | 31860 | 6 | — | 0480-tools-1.js |
| physSolve | 31867 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31907 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32106 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32107 | 1 | — | 0480-tools-1.js |
| prRng | 32110 | 5 | — | 0480-tools-1.js |
| prGcd | 32115 | 1 | — | 0480-tools-1.js |
| prQ | 32116 | 1 | — | 0480-tools-1.js |
| prQtext | 32117 | 1 | — | 0480-tools-1.js |
| prPoly | 32120 | 9 | — | 0480-tools-1.js |
| prMake | 32130 | 75 | — | 0480-tools-1.js |
| prSteps | 32206 | 1 | — | 0480-tools-1.js |
| prAsk | 32207 | 6 | — | 0480-tools-1.js |
| prAnswer | 32214 | 8 | — | 0480-tools-1.js |
| prParts | 32223 | 7 | — | 0480-tools-1.js |
| prJudge | 32231 | 23 | — | 0480-tools-1.js |
| prHint | 32255 | 11 | — | 0480-tools-1.js |
| prRedo | 32266 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32267 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32268 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32272 | 2 | — | 0480-tools-1.js |
| prIsIT | 32274 | 1 | — | 0480-tools-1.js |
| prSub | 32275 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32276 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32277 | 76 | — | 0480-tools-1.js |
| prAskIT | 32353 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32379 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32391 | 18 | — | 0480-tools-1.js |
| prHintIT | 32410 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32438 | 32 | — | 0480-tools-1.js |
| itGoName | 32586 | 6 | — | 0490-tools-2.js |
| itGo | 32592 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32597 | 23 | — | 0490-tools-2.js |
| openITIndex | 32620 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32634 | 13 | — | 0490-tools-2.js |
| prPrint | 32647 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32657 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32767 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32851 | 1 | — | 0490-tools-2.js |
| cardOf | 32860 | 1 | — | 0490-tools-2.js |
| levelName | 32861 | 1 | — | 0490-tools-2.js |
| openLearn | 32862 | 30 | — | 0490-tools-2.js |
| cardGraph | 32893 | 34 | — | 0490-tools-2.js |
| cardExample | 32930 | 18 | — | 0490-tools-2.js |
| cardSection | 32948 | 1 | — | 0490-tools-2.js |
| symLearned | 32965 | 1 | — | 0490-tools-2.js |
| symDictInto | 32966 | 26 | — | 0490-tools-2.js |
| symExample | 32994 | 5 | — | 0490-tools-2.js |
| symSlider | 33000 | 25 | — | 0490-tools-2.js |
| openSymCard | 33026 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33053 | 33 | — | 0490-tools-2.js |
| openCard | 33087 | 34 | — | 0490-tools-2.js |
| autoArgs | 33122 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33132 | 27 | — | 0490-tools-2.js |
| keyWhere | 33163 | 8 | — | 0490-tools-2.js |
| howShown | 33171 | 1 | — | 0490-tools-2.js |
| howGo | 33172 | 1 | — | 0490-tools-2.js |
| howRow | 33173 | 9 | — | 0490-tools-2.js |
| cardForLine | 33183 | 24 | — | 0490-tools-2.js |
| cardKeys | 33208 | 1 | — | 0490-tools-2.js |
| cardHow | 33213 | 7 | — | 0490-tools-2.js |
| lsE | 33221 | 1 | — | 0490-tools-2.js |
| lsS | 33222 | 1 | — | 0490-tools-2.js |
| lessonFill | 33233 | 10 | — | 0490-tools-2.js |
| prHow | 33244 | 1 | — | 0490-tools-2.js |
| unitSheet | 33247 | 10 | — | 0490-tools-2.js |
| newestLine | 33260 | 1 | — | 0490-tools-2.js |
| openToolId | 33261 | 1 | — | 0490-tools-2.js |
| open3dTry | 33262 | 7 | — | 0490-tools-2.js |
| needLine | 33269 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33270 | 36 | — | 0490-tools-2.js |
| openAppCard | 33306 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33325 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33330 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33338 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33350 | 8 | — | 0500-lists.js |
| openLists | 33358 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33368 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33427 | 2 | — | 0510-result-actions.js |
| copyActs | 33429 | 1 | — | 0510-result-actions.js |
| valueSheet | 33430 | 6 | — | 0510-result-actions.js |
| resultSheet | 33438 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33452 | 7 | — | 0510-result-actions.js |
| keepResult | 33464 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33631 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33833 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33869 | 10 | — | 0520-settings.js |
| fitBar | 33885 | 8 | — | 0520-settings.js |
| fitEntry | 33903 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33919 | 10 | — | 0520-settings.js |
| precisionSheet | 33930 | 14 | — | 0520-settings.js |
| cycle | 33944 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33970 | 5 | — | 0530-about.js |
| shareApp | 33976 | 6 | — | 0530-about.js |
| sendFeedback | 33984 | 9 | — | 0530-about.js |
| openAbout | 33993 | 51 | — | 0530-about.js |
| loadLicenses | 34045 | 10 | — | 0530-about.js |
| openLicenses | 34055 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34085 | 1 | — | 0540-pro.js |
| proPrompt | 34091 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34128 | 5 | — | 0540-pro.js |
| openTerms | 34136 | 1 | — | 0540-pro.js |
| cautionLine | 34142 | 4 | — | 0540-pro.js |
| joinSentences | 34147 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34152 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34164 | 1 | — | 0540-pro.js |
| PRO_LINE | 34166 | 24 | — | 0540-pro.js |
| PRO_INFO | 34191 | 32 | — | 0540-pro.js |
| proFeatures | 34227 | 7 | — | 0540-pro.js |
| proIco | 34257 | 6 | — | 0540-pro.js |
| freeFeatures | 34264 | 6 | — | 0540-pro.js |
| openPro | 34270 | 7 | — | 0540-pro.js |
| proStrip | 34281 | 18 | — | 0540-pro.js |
| fillPro | 34299 | 78 | — | 0540-pro.js |
| buyPro | 34377 | 4 | — | 0540-pro.js |
| restorePro | 34381 | 5 | — | 0540-pro.js |
| proChanged | 34387 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34403 | 30 | — | 0550-export.js |
| plainNumber | 34438 | 4 | — | 0550-export.js |
| clearHistImport | 34450 | 4 | histImport | 0550-export.js |
| importHistory | 34454 | 6 | histImport | 0550-export.js |
| csvContext | 34475 | 6 | — | 0550-export.js |
| readContext | 34481 | 13 | — | 0550-export.js |
| mapSnapshot | 34494 | 1 | — | 0550-export.js |
| fitFormOk | 34499 | 1 | — | 0550-export.js |
| histArith | 34505 | 28 | — | 0550-export.js |
| histValueOk | 34533 | 1 | — | 0550-export.js |
| histDec | 34541 | 1 | — | 0550-export.js |
| histKindCell | 34549 | 1 | — | 0550-export.js |
| histValueCell | 34556 | 1 | — | 0550-export.js |
| histSolFits | 34559 | 9 | — | 0550-export.js |
| histValueFits | 34571 | 21 | — | 0550-export.js |
| histToolFromFile | 34596 | 15 | — | 0550-export.js |
| histKeyExpr | 34612 | 1 | — | 0550-export.js |
| histFromComma | 34614 | 7 | — | 0550-export.js |
| histFromFile | 34625 | 6 | — | 0550-export.js |
| histExprFromFile | 34634 | 4 | — | 0550-export.js |
| histMinute | 34640 | 1 | — | 0550-export.js |
| histFileSame | 34653 | 23 | — | 0550-export.js |
| histAnswerKey | 34679 | 6 | — | 0550-export.js |
| histSameLine | 34688 | 2 | — | 0550-export.js |
| renumberRead | 34694 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34709 | 6 | — | 0550-export.js |
| parseHistoryFile | 34716 | 91 | — | 0550-export.js |
| histCsvKey | 34832 | 1 | — | 0550-export.js |
| readHistoryFile | 34841 | 85 | histPinned | 0550-export.js |
| historyFileText | 34930 | 1 | — | 0550-export.js |
| exportHistory | 34933 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34964 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34969 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34977 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34987 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34993 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35002 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35020 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35050 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35073 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35080 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35115 | 7 | — | 0570-back-pause.js |
| resetKeys | 35126 | 5 | — | 0570-back-pause.js |
| resetSheet | 35131 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35156 | 12 | — | 0570-back-pause.js |
| undoReady | 35170 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35174 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35176 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35179 | 7 | — | 0570-back-pause.js |
| resetAll | 35186 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35216 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35222 | 10 | — | 0570-back-pause.js |
| resetUndo | 35232 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35292 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35301 | 4 | — | 0570-back-pause.js |
| plainObj | 35305 | 1 | — | 0570-back-pause.js |
| keptInner | 35307 | 1 | — | 0570-back-pause.js |
| nameOk | 35309 | 1 | — | 0570-back-pause.js |
| textOk | 35310 | 1 | — | 0570-back-pause.js |
| defVarOk | 35311 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35312 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35315 | 2 | — | 0570-back-pause.js |
| backupValue | 35318 | 53 | — | 0570-back-pause.js |
| backupCheck | 35374 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35423 | 4 | — | 0570-back-pause.js |
| utf8Size | 35448 | 10 | — | 0570-back-pause.js |
| megabytes | 35458 | 1 | — | 0570-back-pause.js |
| groupedInt | 35459 | 1 | — | 0570-back-pause.js |
| backupOver | 35461 | 35 | — | 0570-back-pause.js |
| backupData | 35497 | 23 | — | 0570-back-pause.js |
| backupExport | 35520 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35557 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35571 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35589 | 13 | — | 0570-back-pause.js |
| backupArrived | 35603 | 7 | — | 0570-back-pause.js |
| backupSheet | 35611 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35641 | 12 | — | 0570-back-pause.js |
| backupApply | 35653 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35701 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35702 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35735 | 3 | — | 0580-boot.js |
| activeSkin | 35738 | 1 | — | 0580-boot.js |
| skinFace | 35740 | 6 | — | 0580-boot.js |
| openSettingAt | 35747 | 8 | — | 0580-boot.js |
| openThemes | 35756 | 5 | — | 0580-boot.js |
| closeSkinTip | 35766 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35767 | 21 | skinTip | 0580-boot.js |
| tellBars | 35791 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35801 | 7 | — | 0580-boot.js |
| addKeyHint | 35809 | 4 | — | 0580-boot.js |
| syncKeyHints | 35813 | 6 | — | 0580-boot.js |
| fitKeyHints | 35821 | 13 | — | 0580-boot.js |
| applyTheme | 35835 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35866 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35890 | 20 | — | 0580-boot.js |
| chooseLanguage | 35913 | 5 | — | 0580-boot.js |
| langAutoLabel | 35919 | 5 | — | 0580-boot.js |
| langAutoNote | 35924 | 1 | — | 0580-boot.js |
| setLanguage | 35925 | 25 | — | 0580-boot.js |
| boot | 35974 | 28 | — | 0580-boot.js |
| startupMark | 36007 | 8 | — | 0580-boot.js |
| startEngine | 36015 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
