# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,169、ページの関数の一番上の関数 1,580、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22494 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30269 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29307 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23867 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22238 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5092 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27166 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25288 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16058 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33727 | 202 | settings | 0520-settings.js |
| openPlot | 13219 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21324 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24506 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32001 | 193 | tools | 0480-tools-1.js |
| openWhole | 8717 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18644 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20318 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19409 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16281 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21116 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31006 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28907 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11004 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25595 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31759 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16846 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15803 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15558 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13896 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20790 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11166 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2518 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27399 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10457 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2024 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2259 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25768 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7865 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2483 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25896 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29180 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 46 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12076 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35797 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5069 | 3 | 2 | commit, commitWork |
| stopping | 5069 | 3 | 2 | commit, commitWork |
| skinTip | 35862 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5069 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11536 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12076 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34544 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 45 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3086 | 11 | 1 | startEngine |
| ansNos | 1416 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2068 | 6 | 1 | foldKeys |
| dualKeys | 2024 | 5 | 1 | applyDualKeys |
| histTouching | 1550 | 4 | 1 | histTouchEnd |
| rpnKeys | 1977 | 4 | 1 | buildKeypad |
| digitsSeen | 26611 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 34057 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2196 | 2 | 1 | progBand |
| previewTimer | 3086 | 2 | 1 | exprChanged |
| busyTimer | 5069 | 2 | 1 | commitWork |
| flashTimer | 5363 | 2 | 1 | flashRecorded |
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
| symPage | 1937 | 23 | — | 0080-elements-1.js |
| symFields | 1961 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1978 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2026 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2049 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2050 | 12 | — | 0080-elements-1.js |
| foldKeys | 2069 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2085 | 35 | — | 0080-elements-1.js |
| setPage | 2120 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2133 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2146 | 9 | — | 0080-elements-1.js |
| progOn | 2166 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2167 | 4 | — | 0080-elements-1.js |
| progType | 2172 | 7 | — | 0080-elements-1.js |
| progInt | 2180 | 5 | — | 0080-elements-1.js |
| progParts | 2185 | 11 | — | 0080-elements-1.js |
| progBand | 2197 | 10 | progEl | 0080-elements-1.js |
| progSave | 2207 | 1 | — | 0080-elements-1.js |
| rpnClean | 2223 | 9 | — | 0080-elements-1.js |
| rpnItem | 2233 | 8 | — | 0080-elements-1.js |
| rpnLine | 2242 | 1 | — | 0080-elements-1.js |
| rpnFill | 2244 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2251 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2258 | 1 | — | 0080-elements-1.js |
| rpnSave | 2260 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2261 | 1 | — | 0080-elements-1.js |
| rpnKey | 2265 | 7 | — | 0080-elements-1.js |
| rpnArg | 2275 | 14 | — | 0080-elements-1.js |
| rpnWork | 2292 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2302 | 1 | — | 0080-elements-1.js |
| rpnTake | 2303 | 15 | — | 0080-elements-1.js |
| rpnOp | 2318 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2343 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2354 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2365 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2371 | 7 | — | 0080-elements-1.js |
| rpnShown | 2382 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2395 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2426 | 6 | — | 0080-elements-1.js |
| progRefresh | 2433 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2438 | 37 | — | 0080-elements-1.js |
| offerUndo | 2484 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2489 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2507 | 8 | — | 0080-elements-1.js |
| tgt | 2519 | 1 | — | 0080-elements-1.js |
| targetChanged | 2520 | 1 | — | 0080-elements-1.js |
| boxSelected | 2522 | 1 | — | 0080-elements-1.js |
| insert | 2523 | 32 | — | 0080-elements-1.js |
| naturalKey | 2560 | 17 | — | 0080-elements-1.js |
| naturalMove | 2579 | 11 | — | 0080-elements-1.js |
| mlOn | 2597 | 1 | — | 0080-elements-1.js |
| mlLoad | 2598 | 10 | — | 0080-elements-1.js |
| mlSetup | 2609 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2638 | 1 | — | 0080-elements-1.js |
| mlFromField | 2641 | 12 | — | 0080-elements-1.js |
| mlChanged | 2654 | 12 | — | 0080-elements-1.js |
| mlTidy | 2669 | 5 | — | 0080-elements-1.js |
| mlWords | 2675 | 5 | — | 0080-elements-1.js |
| mlTeX | 2685 | 15 | — | 0080-elements-1.js |
| mlInsert | 2701 | 11 | — | 0080-elements-1.js |
| mlAction | 2713 | 9 | — | 0080-elements-1.js |
| action | 2722 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2812 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2930 | 14 | — | 0080-elements-1.js |
| autosize | 2944 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2966 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2973 | 15 | — | 0080-elements-1.js |
| revealX | 2988 | 15 | — | 0080-elements-1.js |
| focusExpr | 3003 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3021 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3053 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3069 | 7 | — | 0090-elements-2.js |
| normalizeField | 3076 | 7 | — | 0090-elements-2.js |
| noteField | 3093 | 9 | — | 0090-elements-2.js |
| stepField | 3102 | 13 | — | 0090-elements-2.js |
| syncTyping | 3117 | 1 | — | 0090-elements-2.js |
| exprChanged | 3118 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3139 | 1 | — | 0090-elements-2.js |
| updateMathView | 3143 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3173 | 8 | — | 0090-elements-2.js |
| mathMarks | 3184 | 9 | — | 0090-elements-2.js |
| naturalSource | 3196 | 8 | — | 0090-elements-2.js |
| revealAt | 3204 | 10 | — | 0090-elements-2.js |
| revealIn | 3215 | 5 | — | 0090-elements-2.js |
| inputNotes | 3253 | 84 | — | 0090-elements-2.js |
| withNotes | 3338 | 10 | — | 0090-elements-2.js |
| previewFor | 3350 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3376 | 9 | — | 0090-elements-2.js |
| previewRefs | 3388 | 9 | — | 0090-elements-2.js |
| runPreview | 3397 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3432 | 16 | — | 0090-elements-2.js |
| shownText | 3449 | 6 | — | 0090-elements-2.js |
| displayResult | 3455 | 6 | — | 0090-elements-2.js |
| copyResultText | 3463 | 5 | — | 0090-elements-2.js |
| latexOf | 3471 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3505 | 20 | — | 0090-elements-2.js |
| ungroupText | 3527 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3533 | 4 | — | 0090-elements-2.js |
| resultText | 3537 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3548 | 40 | — | 0090-elements-2.js |
| supText | 3601 | 1 | — | 0090-elements-2.js |
| topApprox | 3603 | 13 | — | 0090-elements-2.js |
| resultLines | 3617 | 7 | — | 0090-elements-2.js |
| hasUnits | 3625 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3630 | 7 | — | 0090-elements-2.js |
| numberNodes | 3640 | 41 | — | 0090-elements-2.js |
| plainInto | 3682 | 13 | — | 0090-elements-2.js |
| groupText | 3701 | 14 | — | 0090-elements-2.js |
| mathWords | 3719 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3783 | 8 | — | 0090-elements-2.js |
| mjLoad | 3797 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3817 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3854 | 7 | — | 0090-elements-2.js |
| showResult | 3861 | 20 | — | 0090-elements-2.js |
| showReply | 3881 | 1 | — | 0090-elements-2.js |
| fitLines | 3884 | 27 | — | 0090-elements-2.js |
| mathResult | 3917 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4057 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4058 | 6 | — | 0090-elements-2.js |
| endsOpen | 4065 | 1 | — | 0090-elements-2.js |
| localMessage | 4066 | 13 | — | 0090-elements-2.js |
| sayable | 4087 | 1 | — | 0090-elements-2.js |
| POLE | 4088 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4089 | 1 | — | 0090-elements-2.js |
| typedCall | 4091 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4102 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4115 | 1 | — | 0100-giac-1.js |
| casKind | 4116 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4135 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4147 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4157 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4167 | 10 | — | 0100-giac-1.js |
| casHint | 4178 | 13 | — | 0100-giac-1.js |
| casLoad | 4194 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4198 | 9 | — | 0100-giac-1.js |
| casFailText | 4209 | 1 | — | 0100-giac-1.js |
| casPlain | 4216 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4217 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4222 | 6 | — | 0100-giac-1.js |
| casSame | 4230 | 5 | — | 0100-giac-1.js |
| casNum | 4251 | 6 | — | 0100-giac-1.js |
| casClose | 4259 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4264 | 1 | — | 0100-giac-1.js |
| listOf | 4265 | 1 | — | 0100-giac-1.js |
| casCheck | 4266 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4374 | 5 | — | 0100-giac-1.js |
| casDefinite | 4384 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4436 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4468 | 23 | — | 0100-giac-1.js |
| topSplit | 4492 | 9 | — | 0100-giac-1.js |
| casAngled | 4507 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4513 | 12 | — | 0100-giac-1.js |
| casTry | 4525 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4660 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4679 | 65 | — | 0100-giac-1.js |
| topArgs | 4745 | 10 | — | 0100-giac-1.js |
| engineForm | 4759 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4760 | 77 | — | 0100-giac-1.js |
| exactAgain | 4848 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4859 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4896 | 15 | — | 0100-giac-1.js |
| quantityName | 4911 | 1 | — | 0100-giac-1.js |
| dimText | 4913 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4925 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4930 | 25 | — | 0100-giac-1.js |
| showPreview | 4963 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4975 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4976 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4977 | 36 | — | 0100-giac-1.js |
| inchHint | 5016 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5027 | 1 | — | 0100-giac-1.js |
| symbolNote | 5030 | 20 | — | 0100-giac-1.js |
| inchNote | 5050 | 11 | — | 0100-giac-1.js |
| cutMessage | 5062 | 6 | — | 0100-giac-1.js |
| commit | 5080 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5092 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5357 | 1 | — | 0100-giac-1.js |
| keptStale | 5358 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5360 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5364 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5371 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5415 | 19 | — | 0100-giac-1.js |
| releaseKept | 5436 | 31 | kept | 0100-giac-1.js |
| keptCut | 5472 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5520 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5543 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5553 | 16 | — | 0100-giac-1.js |
| definitionMade | 5569 | 27 | — | 0100-giac-1.js |
| setInput | 5596 | 8 | — | 0100-giac-1.js |
| hasAns | 5610 | 1 | — | 0110-giac-2.js |
| ansResolved | 5611 | 13 | — | 0110-giac-2.js |
| ansAgain | 5629 | 22 | ansLater | 0110-giac-2.js |
| announce | 5674 | 7 | — | 0110-giac-2.js |
| formBoxes | 5707 | 1 | — | 0110-giac-2.js |
| cfRow | 5709 | 1 | — | 0110-giac-2.js |
| cfCol | 5710 | 1 | — | 0110-giac-2.js |
| cfOp | 5711 | 1 | — | 0110-giac-2.js |
| cfBig | 5712 | 1 | — | 0110-giac-2.js |
| cfT | 5713 | 1 | — | 0110-giac-2.js |
| cfLbl | 5714 | 1 | — | 0110-giac-2.js |
| textWidth | 5814 | 1 | — | 0110-giac-2.js |
| cfTeX | 5816 | 1 | — | 0110-giac-2.js |
| renderTeX | 5817 | 4 | — | 0110-giac-2.js |
| scanBox | 5825 | 11 | — | 0110-giac-2.js |
| boxText | 5837 | 5 | — | 0110-giac-2.js |
| isName | 5842 | 1 | — | 0110-giac-2.js |
| asUnknown | 5845 | 5 | — | 0110-giac-2.js |
| formUnknown | 5853 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5855 | 9 | — | 0110-giac-2.js |
| formVar | 5865 | 5 | — | 0110-giac-2.js |
| formValue | 5870 | 10 | — | 0110-giac-2.js |
| eqNames | 5881 | 4 | — | 0110-giac-2.js |
| countEq | 5885 | 1 | — | 0110-giac-2.js |
| formProblems | 5887 | 36 | — | 0110-giac-2.js |
| formMissing | 5924 | 9 | — | 0110-giac-2.js |
| openForm | 5934 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6057 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6119 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6143 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6193 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6197 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6232 | 7 | — | 0110-giac-2.js |
| showCellPos | 6239 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6244 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6272 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6282 | 1 | — | 0110-giac-2.js |
| buildEquations | 6283 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6317 | 2 | — | 0110-giac-2.js |
| removeEquation | 6319 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6330 | 6 | — | 0110-giac-2.js |
| eqSide | 6337 | 5 | — | 0110-giac-2.js |
| solveExpr | 6342 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6356 | 4 | — | 0110-giac-2.js |
| closeForm | 6360 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6372 | 4 | — | 0110-giac-2.js |
| focusBox | 6379 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6388 | 11 | — | 0110-giac-2.js |
| formEnter | 6402 | 17 | — | 0110-giac-2.js |
| formChanged | 6419 | 67 | — | 0110-giac-2.js |
| revealResult | 6490 | 14 | — | 0110-giac-2.js |
| formInsert | 6505 | 17 | — | 0110-giac-2.js |
| formCalculate | 6522 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6555 | 8 | — | 0110-giac-2.js |
| formRestore | 6563 | 8 | — | 0110-giac-2.js |
| formRemember | 6572 | 19 | — | 0110-giac-2.js |
| keepDraft | 6594 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6599 | 5 | — | 0110-giac-2.js |
| formStep | 6605 | 14 | — | 0110-giac-2.js |
| formClear | 6619 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6630 | 23 | — | 0110-giac-2.js |
| matrixCells | 6654 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6664 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6677 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6694 | 11 | — | 0110-giac-2.js |
| pasteValue | 6707 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6715 | 10 | — | 0110-giac-2.js |
| pastedValues | 6726 | 12 | — | 0110-giac-2.js |
| pasteText | 6740 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6746 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6813 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6822 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6851 | 27 | — | 0110-giac-2.js |
| parseBlock | 6878 | 17 | — | 0110-giac-2.js |
| formPaste | 6895 | 42 | — | 0110-giac-2.js |
| splitTop | 6939 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6950 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6993 | 8 | — | 0110-giac-2.js |
| hasX | 7007 | 1 | — | 0110-giac-2.js |
| hasVar | 7008 | 1 | — | 0110-giac-2.js |
| r6 | 7009 | 1 | — | 0110-giac-2.js |
| eqVars | 7010 | 4 | — | 0110-giac-2.js |
| formGraphable | 7014 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7034 | 11 | — | 0110-giac-2.js |
| around | 7045 | 1 | — | 0110-giac-2.js |
| pairText | 7046 | 1 | — | 0110-giac-2.js |
| formGraph | 7047 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7131 | 11 | — | 0120-giac-3.js |
| plotSystem | 7143 | 15 | — | 0120-giac-3.js |
| matrixRows | 7169 | 15 | — | 0120-giac-3.js |
| graphRoute | 7184 | 32 | — | 0120-giac-3.js |
| graphOf | 7216 | 23 | — | 0120-giac-3.js |
| graphLabel | 7240 | 2 | — | 0120-giac-3.js |
| plottable | 7247 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7256 | 1 | — | 0120-giac-3.js |
| beforeClose | 7258 | 4 | — | 0120-giac-3.js |
| selectBox | 7264 | 17 | — | 0120-giac-3.js |
| firstPart | 7283 | 5 | — | 0120-giac-3.js |
| referenceParts | 7301 | 1 | — | 0120-giac-3.js |
| referenceText | 7302 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7303 | 1 | — | 0120-giac-3.js |
| lineRefs | 7305 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7306 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7328 | 16 | — | 0120-giac-3.js |
| rowValue | 7349 | 7 | — | 0120-giac-3.js |
| insertText | 7359 | 7 | — | 0120-giac-3.js |
| wrapValue | 7366 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7380 | 7 | — | 0120-giac-3.js |
| roundHowText | 7388 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7394 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7419 | 4 | — | 0120-giac-3.js |
| halfUlp | 7424 | 5 | — | 0120-giac-3.js |
| keptValue | 7436 | 7 | — | 0120-giac-3.js |
| applyUnc | 7445 | 10 | — | 0120-giac-3.js |
| settlePM | 7459 | 1 | — | 0120-giac-3.js |
| settleUnc | 7464 | 21 | — | 0120-giac-3.js |
| pmRight | 7503 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7504 | 1 | — | 0120-giac-3.js |
| lossKind | 7505 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7520 | 1 | — | 0120-giac-3.js |
| lossFound | 7523 | 17 | — | 0120-giac-3.js |
| settleLoss | 7542 | 31 | — | 0120-giac-3.js |
| lossPreview | 7575 | 6 | — | 0120-giac-3.js |
| decParts | 7583 | 6 | — | 0120-giac-3.js |
| sigDigits | 7590 | 1 | — | 0120-giac-3.js |
| roundSig | 7592 | 12 | — | 0120-giac-3.js |
| decAgree | 7605 | 7 | — | 0120-giac-3.js |
| curPrecision | 7613 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7617 | 1 | — | 0120-giac-3.js |
| ansBack | 7633 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7652 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7655 | 1 | — | 0120-giac-3.js |
| bigTried | 7656 | 1 | — | 0120-giac-3.js |
| hpGet | 7657 | 1 | — | 0120-giac-3.js |
| selUnc | 7661 | 5 | — | 0120-giac-3.js |
| lineUsable | 7667 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7669 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7673 | 5 | — | 0120-giac-3.js |
| refApprox | 7679 | 10 | — | 0120-giac-3.js |
| refineRefs | 7693 | 30 | — | 0120-giac-3.js |
| lineAgain | 7728 | 1 | — | 0120-giac-3.js |
| bigExact | 7729 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7771 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7783 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7789 | 4 | — | 0120-giac-3.js |
| insertResult | 7794 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7832 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7841 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7843 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7849 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7850 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7858 | 1 | — | 0120-giac-3.js |
| renderHistory | 7866 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7905 | 4 | — | 0120-giac-3.js |
| drawOlder | 7909 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7924 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7928 | 12 | — | 0120-giac-3.js |
| historyItem | 7941 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8004 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8030 | 16 | — | 0120-giac-3.js |
| oneItems | 8052 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8053 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8054 | 11 | — | 0120-giac-3.js |
| oneLines | 8065 | 14 | — | 0120-giac-3.js |
| edgeFade | 8081 | 6 | — | 0120-giac-3.js |
| fadeSel | 8091 | 1 | — | 0120-giac-3.js |
| fadesIn | 8092 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8105 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8114 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8140 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8191 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8192 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8200 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8234 | 89 | — | 0120-giac-3.js |
| functionOfX | 8326 | 8 | — | 0120-giac-3.js |
| outerParens | 8335 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8354 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8413 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8423 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8433 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8446 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8450 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8462 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8474 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8477 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8497 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8503 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8504 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8511 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8538 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8558 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8671 | 39 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8717 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8906 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8971 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9003 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9023 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10135 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10147 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10170 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10173 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10177 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10194 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10198 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10199 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10211 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10222 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10284 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10323 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10441 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10483 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10490 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10491 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10504 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10505 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10506 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10512 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10538 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10546 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10612 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10654 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10663 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10672 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10681 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10691 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10705 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10721 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10726 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10738 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10739 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10740 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10742 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10745 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10752 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10764 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10765 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10767 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10776 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10779 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10790 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10791 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10808 | 8 | — | 0150-a-line-of-the.js |
| memValue | 10820 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10834 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10835 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10837 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10884 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10902 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10910 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10931 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10932 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10943 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10956 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10990 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11004 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11158 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11167 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11185 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11194 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11215 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11221 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11242 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11248 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11258 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11273 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11305 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11310 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11349 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11377 | 17 | — | 0150-a-line-of-the.js |
| panel | 11396 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11441 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11508 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11516 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11537 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11542 | 14 | — | 0160-examples.js |
| runStarter | 11556 | 6 | nextOpts | 0160-examples.js |
| useExample | 11706 | 5 | — | 0160-examples.js |
| openExamples | 11711 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11745 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11780 | 7 | — | 0170-catalogs.js |
| catName | 11824 | 1 | — | 0170-catalogs.js |
| openCatalog | 11943 | 73 | — | 0170-catalogs.js |
| catalogRow | 12016 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12049 | 11 | — | 0170-catalogs.js |
| useItem | 12060 | 5 | — | 0170-catalogs.js |
| unitText | 12102 | 5 | — | 0170-catalogs.js |
| loadSugData | 12107 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12114 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12142 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12158 | 15 | — | 0170-catalogs.js |
| unitsIn | 12175 | 14 | — | 0170-catalogs.js |
| unitNote | 12189 | 1 | — | 0170-catalogs.js |
| conversionChips | 12191 | 13 | — | 0170-catalogs.js |
| nameChips | 12206 | 40 | — | 0170-catalogs.js |
| unitCategory | 12247 | 4 | — | 0170-catalogs.js |
| showSuggest | 12251 | 11 | — | 0170-catalogs.js |
| applySuggest | 12263 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12284 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12326 | 62 | — | 0170-catalogs.js |
| argContext | 12393 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12411 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12447 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12475 | 1 | — | 0180-plot.js |
| topParts | 12477 | 12 | — | 0180-plot.js |
| topEquals | 12490 | 9 | — | 0180-plot.js |
| lineItems | 12502 | 28 | — | 0180-plot.js |
| equal2dKey | 12534 | 1 | — | 0180-plot.js |
| equal2dFor | 12535 | 9 | — | 0180-plot.js |
| plotItems | 12544 | 7 | — | 0180-plot.js |
| itemDefines | 12554 | 1 | — | 0180-plot.js |
| boxKind | 12568 | 1 | — | 0180-plot.js |
| tRange | 12570 | 1 | — | 0180-plot.js |
| sampleCurve | 12572 | 27 | — | 0180-plot.js |
| marchCells | 12601 | 48 | — | 0180-plot.js |
| gridAxis | 12649 | 1 | — | 0180-plot.js |
| computeImplicit | 12651 | 50 | — | 0180-plot.js |
| implicitWindow | 12702 | 8 | — | 0180-plot.js |
| shownExpr | 12713 | 1 | — | 0180-plot.js |
| setItems | 12714 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12754 | 1 | — | 0190-sliders.js |
| sliderLetters | 12756 | 13 | — | 0190-sliders.js |
| withSliders | 12770 | 4 | — | 0190-sliders.js |
| sliderOf | 12777 | 9 | — | 0190-sliders.js |
| sliderSet | 12786 | 5 | — | 0190-sliders.js |
| sliderNum | 12792 | 5 | — | 0190-sliders.js |
| sliderValues | 12797 | 5 | — | 0190-sliders.js |
| sliderShown | 12802 | 1 | — | 0190-sliders.js |
| sliderBox | 12805 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12931 | 22 | — | 0190-sliders.js |
| sliderGif | 12955 | 39 | — | 0190-sliders.js |
| frameWithBand | 12995 | 12 | — | 0190-sliders.js |
| closedCurve | 13009 | 6 | — | 0190-sliders.js |
| selfCrossings | 13021 | 35 | — | 0190-sliders.js |
| crossesItself | 13056 | 38 | — | 0190-sliders.js |
| overlapShare | 13097 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13133 | 1 | — | 0190-sliders.js |
| curveValue | 13134 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13148 | 23 | — | 0190-sliders.js |
| computeCurves | 13171 | 9 | — | 0190-sliders.js |
| curvesBox | 13181 | 8 | — | 0190-sliders.js |
| drawCurves | 13189 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13209 | 10 | — | 0190-sliders.js |
| openPlot | 13219 | 197 | — | 0190-sliders.js |
| openPlotWith | 13424 | 30 | — | 0190-sliders.js |
| askEngine | 13460 | 4 | — | 0190-sliders.js |
| numValue | 13468 | 4 | — | 0190-sliders.js |
| exactText | 13473 | 4 | — | 0190-sliders.js |
| applyPending | 13478 | 45 | — | 0190-sliders.js |
| compute | 13523 | 92 | — | 0190-sliders.js |
| autoView | 13615 | 50 | — | 0190-sliders.js |
| ctlRoom | 13666 | 4 | — | 0190-sliders.js |
| withoutRoom | 13671 | 5 | — | 0190-sliders.js |
| gifRoom | 13677 | 5 | — | 0190-sliders.js |
| niceStep | 13682 | 6 | — | 0190-sliders.js |
| engineNum | 13689 | 3 | — | 0190-sliders.js |
| fmt | 13693 | 7 | — | 0190-sliders.js |
| gridValues | 13702 | 8 | — | 0190-sliders.js |
| viewOk | 13711 | 4 | — | 0190-sliders.js |
| draw | 13715 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13826 | 27 | — | 0190-sliders.js |
| shortValue | 13855 | 10 | — | 0190-sliders.js |
| zoom | 13865 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13896 | 134 | — | 0190-sliders.js |
| showPoint | 14030 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14056 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14105 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14106 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14111 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14127 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14131 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14132 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14147 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14174 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14184 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14205 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14257 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14262 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14264 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14273 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14284 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14295 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14306 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14330 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14343 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14364 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14371 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14378 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14397 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14415 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14417 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14430 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14457 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14459 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14464 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14487 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14506 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14529 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14535 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14542 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14561 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14587 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14599 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14612 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14619 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14620 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14622 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14623 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14629 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14646 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14673 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14741 | 56 | — | 0230-area.js |
| syncAreaBox | 14798 | 8 | — | 0230-area.js |
| setAreaOpen | 14808 | 11 | — | 0230-area.js |
| revToggled | 14821 | 11 | — | 0230-area.js |
| revFailed | 14840 | 6 | — | 0230-area.js |
| revLit | 14846 | 1 | — | 0230-area.js |
| revTo3d | 14847 | 25 | — | 0230-area.js |
| revHint | 14874 | 13 | — | 0230-area.js |
| revReady | 14889 | 7 | — | 0230-area.js |
| buildShapes | 14900 | 27 | — | 0230-area.js |
| buildShapes2d | 14927 | 1 | — | 0230-area.js |
| drawShape2d | 14930 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14941 | 19 | — | 0230-area.js |
| areaG | 14960 | 1 | — | 0230-area.js |
| areaTyped | 14964 | 1 | — | 0230-area.js |
| areaPairChanged | 14965 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15032 | 16 | — | 0230-area.js |
| findCrossings | 15050 | 32 | — | 0230-area.js |
| niceNumber | 15084 | 14 | — | 0230-area.js |
| short | 15098 | 1 | — | 0230-area.js |
| numberPart | 15100 | 4 | — | 0230-area.js |
| splitRoots | 15105 | 8 | — | 0230-area.js |
| computeArea | 15116 | 10 | — | 0230-area.js |
| areaKey | 15127 | 4 | — | 0230-area.js |
| showAreaMode | 15131 | 7 | — | 0230-area.js |
| setAreaMode | 15138 | 11 | — | 0230-area.js |
| revealArea | 15150 | 9 | — | 0230-area.js |
| computeAreaOnly | 15160 | 72 | — | 0230-area.js |
| numberPartVec | 15232 | 1 | — | 0230-area.js |
| seriesY | 15235 | 11 | — | 0230-area.js |
| drawArea | 15246 | 88 | — | 0230-area.js |
| fmtK | 15335 | 5 | — | 0230-area.js |
| revState | 15341 | 4 | — | 0230-area.js |
| revUndoable | 15345 | 12 | — | 0230-area.js |
| revRestore | 15357 | 7 | — | 0230-area.js |
| revOpen | 15365 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15384 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15385 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15387 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15392 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15402 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15405 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15418 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15452 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15459 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15467 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15487 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15497 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15501 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15556 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15558 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15696 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15723 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15803 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15947 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15979 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15992 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16008 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16009 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16011 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16023 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16036 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16043 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16047 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16058 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16264 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16281 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16447 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16465 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16468 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16492 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16512 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16519 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16544 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16557 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16623 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16737 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16772 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16785 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16815 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16837 | 1 | — | 0260-volume.js |
| shapeTo3d | 16839 | 7 | — | 0260-volume.js |
| buildVolume3d | 16846 | 143 | — | 0260-volume.js |
| volumeAuto | 16991 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17003 | 6 | — | 0260-volume.js |
| drawSphere | 17011 | 25 | — | 0260-volume.js |
| clearVolume | 17037 | 8 | — | 0260-volume.js |
| setVolumeShade | 17047 | 15 | — | 0260-volume.js |
| solidNow | 17070 | 7 | — | 0260-volume.js |
| showSolidValues | 17077 | 17 | — | 0260-volume.js |
| solidRefresh | 17095 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17100 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17107 | 30 | — | 0260-volume.js |
| volumeSetup | 17138 | 10 | — | 0260-volume.js |
| realRegion | 17158 | 9 | — | 0260-volume.js |
| findRealRegion | 17167 | 58 | — | 0260-volume.js |
| signChanges | 17226 | 9 | — | 0260-volume.js |
| polar | 17235 | 1 | — | 0260-volume.js |
| regionExpr | 17238 | 6 | — | 0260-volume.js |
| regionNumeric | 17246 | 10 | — | 0260-volume.js |
| regionDigits | 17257 | 1 | — | 0260-volume.js |
| regionExact | 17263 | 1 | — | 0260-volume.js |
| regionIntegral | 17266 | 9 | — | 0260-volume.js |
| aboutValue | 17276 | 1 | — | 0260-volume.js |
| computeVolume | 17279 | 32 | — | 0260-volume.js |
| encOffer | 17314 | 9 | — | 0260-volume.js |
| computeSurface | 17325 | 64 | — | 0260-volume.js |
| encD | 17412 | 1 | — | 0260-volume.js |
| encGrid | 17414 | 5 | — | 0260-volume.js |
| encParts | 17420 | 22 | — | 0260-volume.js |
| encEdge | 17444 | 14 | — | 0260-volume.js |
| nearSimples | 17459 | 12 | — | 0260-volume.js |
| nearSimple | 17471 | 1 | — | 0260-volume.js |
| shiftSq | 17473 | 1 | — | 0260-volume.js |
| encValues | 17475 | 1 | — | 0260-volume.js |
| encRound | 17477 | 39 | — | 0260-volume.js |
| encRect | 17518 | 33 | — | 0260-volume.js |
| encSum | 17553 | 28 | — | 0260-volume.js |
| encNumeric | 17583 | 6 | — | 0260-volume.js |
| encText | 17590 | 12 | — | 0260-volume.js |
| encExpr | 17604 | 13 | — | 0260-volume.js |
| encIntegral | 17619 | 20 | — | 0260-volume.js |
| encRegion | 17642 | 34 | — | 0260-volume.js |
| computeEnclosed | 17677 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17767 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17768 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17782 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17799 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17801 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17900 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17972 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17989 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17989 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17991 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17998 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18013 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18021 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18027 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18061 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18071 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18083 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18167 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18173 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18191 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18264 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18266 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18275 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18300 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18331 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18397 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18417 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18430 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18441 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18442 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18448 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18498 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18499 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18505 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18529 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18538 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18569 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18576 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18579 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18586 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18604 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18608 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18631 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18638 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18643 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18644 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18827 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18840 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18890 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18898 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18914 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18948 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18966 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18967 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18974 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18980 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18992 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18997 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19012 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19031 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19052 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19102 | 10 | — | 0290-3d-plot-1.js |
| labText | 19113 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19116 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19117 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19128 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19143 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19148 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19167 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19182 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19211 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19213 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19215 | 1 | — | 0290-3d-plot-1.js |
| digits | 19217 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19227 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19231 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19238 | 29 | — | 0290-3d-plot-1.js |
| digText | 19268 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19277 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19279 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19281 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19285 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19297 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19377 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19386 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19402 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19409 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19578 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19605 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19634 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19655 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19667 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19680 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19693 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19753 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19756 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19785 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19863 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19894 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19936 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19982 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19989 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19995 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20004 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20009 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20015 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20016 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20017 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20021 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20022 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20023 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20031 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20083 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20107 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20164 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20194 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20225 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20249 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20256 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20311 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20318 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20529 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20548 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20591 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20594 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20595 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20597 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20601 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20607 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20722 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20770 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20790 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20925 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20938 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20995 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21116 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21281 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21324 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21524 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21545 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21547 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21558 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21577 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21608 | 1 | — | 0310-3d-plot-3.js |
| pp | 21610 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21613 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21620 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21630 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21637 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21675 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21715 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21723 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21730 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21760 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21762 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21769 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21786 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21800 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21875 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21990 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22060 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22089 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22142 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22167 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22226 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22238 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22490 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22494 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23277 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23290 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23311 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23342 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23562 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23563 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23565 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23574 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23575 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23577 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23580 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23581 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23587 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23598 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23599 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23612 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23645 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23657 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23677 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23700 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23724 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23745 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23760 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23780 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23805 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23815 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23838 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23867 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24391 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24397 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24399 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24418 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24476 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24480 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24486 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24494 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24506 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24708 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24711 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24714 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24715 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24716 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24742 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24749 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24761 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24770 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24790 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24813 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24819 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24823 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24842 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24880 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24924 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24958 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24960 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24961 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24967 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24969 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24981 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24994 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25006 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25017 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25036 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25049 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25071 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25078 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25090 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25095 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25140 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25168 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25183 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25220 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25288 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25499 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25524 | 14 | — | 0380-user-definitions.js |
| noteNames | 25539 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25555 | 26 | — | 0380-user-definitions.js |
| renameDef | 25585 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25594 | 1 | — | 0380-user-definitions.js |
| openDefs | 25595 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25742 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25750 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25769 | 9 | — | 0390-exchange-rates.js |
| openRates | 25778 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25812 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25822 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25823 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25832 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25843 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25853 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25897 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25918 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25930 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25943 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25956 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25957 | 28 | — | 0400-history-search-selection.js |
| selKey | 25990 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25991 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26015 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26040 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26048 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26076 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26084 | 12 | — | 0400-history-search-selection.js |
| selMore | 26096 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26169 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26174 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26186 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26187 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26203 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26212 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26237 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26262 | 12 | — | 0410-memory-keys.js |
| showMemory | 26274 | 6 | — | 0410-memory-keys.js |
| memOp | 26286 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26303 | 3 | — | 0410-memory-keys.js |
| memAdd | 26306 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26356 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26373 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26383 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26389 | 5 | — | 0420-what-is-new.js |
| closeNews | 26396 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26397 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26442 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26465 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26466 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26469 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26480 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26482 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26511 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26521 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26526 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26535 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26585 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26587 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26603 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26612 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26621 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26639 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26661 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26679 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26688 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26705 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26708 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26714 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26723 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26733 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26744 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26767 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26788 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26789 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26803 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26809 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26815 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26830 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26934 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26941 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26969 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26975 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26984 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26991 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27000 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27005 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27010 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27011 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27012 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27021 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27026 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27037 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27044 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27068 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27071 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27088 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27119 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27126 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27129 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27132 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27136 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27147 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27166 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27384 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27402 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27404 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27412 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27415 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27424 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27431 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27438 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27466 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27467 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27471 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27483 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27497 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27559 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27592 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27681 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27694 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27727 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27790 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27792 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27828 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27835 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27837 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27838 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27840 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27840 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27841 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27843 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27845 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27846 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27849 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27853 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27853 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27855 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27856 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27857 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27859 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27861 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27874 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27880 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27883 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27884 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27888 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27949 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27959 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27969 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28072 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28147 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28197 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28270 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28310 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28315 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28321 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28379 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28386 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28388 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28408 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28409 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28410 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28412 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28415 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28416 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28462 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28477 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28481 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28487 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28493 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28539 | 1 | — | 0450-conversion.js |
| fuelFrom | 28540 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28543 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28562 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28564 | 5 | — | 0460-statistics-1.js |
| statNum | 28570 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28585 | 5 | — | 0460-statistics-1.js |
| statVal | 28594 | 4 | — | 0460-statistics-1.js |
| statPlain | 28606 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28617 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28629 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28641 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28654 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28661 | 4 | — | 0460-statistics-1.js |
| statMedian | 28671 | 1 | — | 0460-statistics-1.js |
| statSum | 28675 | 5 | — | 0460-statistics-1.js |
| statOne | 28681 | 17 | — | 0460-statistics-1.js |
| allSame | 28701 | 1 | — | 0460-statistics-1.js |
| statLine | 28704 | 17 | — | 0460-statistics-1.js |
| statR2 | 28723 | 10 | — | 0460-statistics-1.js |
| statModels | 28734 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28853 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28863 | 14 | — | 0460-statistics-1.js |
| slipKey | 28905 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28907 | 155 | — | 0460-statistics-1.js |
| importDecode | 29077 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29094 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29115 | 7 | — | 0460-statistics-1.js |
| importParse | 29123 | 33 | — | 0460-statistics-1.js |
| importFailText | 29156 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29167 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29182 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29257 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29281 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29287 | 2 | — | 0460-statistics-1.js |
| noteWord | 29291 | 1 | — | 0460-statistics-1.js |
| noteUses | 29293 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29307 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29974 | 9 | — | 0460-statistics-1.js |
| DISTS | 29984 | 7 | — | 0460-statistics-1.js |
| distCheck | 29993 | 7 | — | 0460-statistics-1.js |
| distPdf | 30001 | 14 | — | 0460-statistics-1.js |
| distMoments | 30036 | 7 | — | 0470-statistics-2.js |
| distRange | 30043 | 8 | — | 0470-statistics-2.js |
| distExpr | 30057 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30074 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30117 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30145 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30161 | 8 | — | 0470-statistics-2.js |
| tickNum | 30169 | 1 | — | 0470-statistics-2.js |
| binStep | 30173 | 10 | — | 0470-statistics-2.js |
| statPoly | 30184 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30205 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30207 | 1 | — | 0470-statistics-2.js |
| statsNow | 30213 | 1 | — | 0470-statistics-2.js |
| statsWith | 30220 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30232 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30255 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30269 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31006 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31371 | 1 | — | 0480-tools-1.js |
| toolMatches | 31372 | 6 | — | 0480-tools-1.js |
| toolTexts | 31383 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31396 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31405 | 4 | — | 0480-tools-1.js |
| toolMoment | 31414 | 1 | — | 0480-tools-1.js |
| toolCopy | 31415 | 1 | — | 0480-tools-1.js |
| toolKeep | 31416 | 1 | — | 0480-tools-1.js |
| toolMemo | 31418 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31419 | 1 | — | 0480-tools-1.js |
| itApi | 31420 | 8 | — | 0480-tools-1.js |
| loadCAD | 31429 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31435 | 4 | — | 0480-tools-1.js |
| cadApi | 31439 | 12 | — | 0480-tools-1.js |
| openCAD | 31451 | 4 | — | 0480-tools-1.js |
| pickCad | 31457 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31482 | 8 | — | 0480-tools-1.js |
| cadArrived | 31490 | 26 | — | 0480-tools-1.js |
| loadAR | 31517 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31520 | 4 | — | 0480-tools-1.js |
| arApi | 31526 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31533 | 3 | — | 0480-tools-1.js |
| loadTech | 31539 | 4 | — | 0480-tools-1.js |
| jsonOf | 31543 | 1 | — | 0480-tools-1.js |
| techApi | 31544 | 23 | — | 0480-tools-1.js |
| openTech | 31567 | 3 | — | 0480-tools-1.js |
| addToolLine | 31572 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31585 | 1 | — | 0480-tools-1.js |
| itKindOf | 31590 | 15 | — | 0480-tools-1.js |
| itWork | 31605 | 4 | — | 0480-tools-1.js |
| itPreview | 31610 | 8 | — | 0480-tools-1.js |
| itCommit | 31619 | 8 | — | 0480-tools-1.js |
| updateItBand | 31630 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31646 | 3 | — | 0480-tools-1.js |
| useTool | 31649 | 11 | — | 0480-tools-1.js |
| toolRow | 31660 | 5 | — | 0480-tools-1.js |
| openTools | 31665 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31731 | 2 | — | 0480-tools-1.js |
| PV | 31734 | 23 | — | 0480-tools-1.js |
| PHYS | 31759 | 144 | — | 0480-tools-1.js |
| sigDigits | 31904 | 8 | — | 0480-tools-1.js |
| sigRound | 31914 | 13 | — | 0480-tools-1.js |
| unitShow | 31928 | 1 | — | 0480-tools-1.js |
| supNum | 31929 | 1 | — | 0480-tools-1.js |
| unitDim | 31932 | 8 | — | 0480-tools-1.js |
| physValue | 31942 | 11 | — | 0480-tools-1.js |
| physParse | 31954 | 6 | — | 0480-tools-1.js |
| physSolve | 31961 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32001 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32202 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32203 | 1 | — | 0480-tools-1.js |
| prRng | 32206 | 5 | — | 0480-tools-1.js |
| prGcd | 32211 | 1 | — | 0480-tools-1.js |
| prQ | 32212 | 1 | — | 0480-tools-1.js |
| prQtext | 32213 | 1 | — | 0480-tools-1.js |
| prPoly | 32216 | 9 | — | 0480-tools-1.js |
| prMake | 32226 | 75 | — | 0480-tools-1.js |
| prSteps | 32302 | 1 | — | 0480-tools-1.js |
| prAsk | 32303 | 6 | — | 0480-tools-1.js |
| prAnswer | 32310 | 8 | — | 0480-tools-1.js |
| prParts | 32319 | 7 | — | 0480-tools-1.js |
| prJudge | 32327 | 23 | — | 0480-tools-1.js |
| prHint | 32351 | 11 | — | 0480-tools-1.js |
| prRedo | 32362 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32363 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32364 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32368 | 2 | — | 0480-tools-1.js |
| prIsIT | 32370 | 1 | — | 0480-tools-1.js |
| prSub | 32371 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32372 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32373 | 76 | — | 0480-tools-1.js |
| prAskIT | 32449 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32475 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32487 | 18 | — | 0480-tools-1.js |
| prHintIT | 32506 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32534 | 32 | — | 0480-tools-1.js |
| itGoName | 32682 | 6 | — | 0490-tools-2.js |
| itGo | 32688 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32693 | 23 | — | 0490-tools-2.js |
| openITIndex | 32716 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32730 | 13 | — | 0490-tools-2.js |
| prPrint | 32743 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32753 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32863 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32947 | 1 | — | 0490-tools-2.js |
| cardOf | 32956 | 1 | — | 0490-tools-2.js |
| levelName | 32957 | 1 | — | 0490-tools-2.js |
| openLearn | 32958 | 30 | — | 0490-tools-2.js |
| cardGraph | 32989 | 34 | — | 0490-tools-2.js |
| cardExample | 33026 | 18 | — | 0490-tools-2.js |
| cardSection | 33044 | 1 | — | 0490-tools-2.js |
| symLearned | 33061 | 1 | — | 0490-tools-2.js |
| symDictInto | 33062 | 26 | — | 0490-tools-2.js |
| symExample | 33090 | 5 | — | 0490-tools-2.js |
| symSlider | 33096 | 25 | — | 0490-tools-2.js |
| openSymCard | 33122 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33149 | 33 | — | 0490-tools-2.js |
| openCard | 33183 | 34 | — | 0490-tools-2.js |
| autoArgs | 33218 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33228 | 27 | — | 0490-tools-2.js |
| keyWhere | 33259 | 8 | — | 0490-tools-2.js |
| howShown | 33267 | 1 | — | 0490-tools-2.js |
| howGo | 33268 | 1 | — | 0490-tools-2.js |
| howRow | 33269 | 9 | — | 0490-tools-2.js |
| cardForLine | 33279 | 24 | — | 0490-tools-2.js |
| cardKeys | 33304 | 1 | — | 0490-tools-2.js |
| cardHow | 33309 | 7 | — | 0490-tools-2.js |
| lsE | 33317 | 1 | — | 0490-tools-2.js |
| lsS | 33318 | 1 | — | 0490-tools-2.js |
| lessonFill | 33329 | 10 | — | 0490-tools-2.js |
| prHow | 33340 | 1 | — | 0490-tools-2.js |
| unitSheet | 33343 | 10 | — | 0490-tools-2.js |
| newestLine | 33356 | 1 | — | 0490-tools-2.js |
| openToolId | 33357 | 1 | — | 0490-tools-2.js |
| open3dTry | 33358 | 7 | — | 0490-tools-2.js |
| needLine | 33365 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33366 | 36 | — | 0490-tools-2.js |
| openAppCard | 33402 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33421 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33426 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33434 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33446 | 8 | — | 0500-lists.js |
| openLists | 33454 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33464 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33523 | 2 | — | 0510-result-actions.js |
| copyActs | 33525 | 1 | — | 0510-result-actions.js |
| valueSheet | 33526 | 6 | — | 0510-result-actions.js |
| resultSheet | 33534 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33548 | 7 | — | 0510-result-actions.js |
| keepResult | 33560 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33727 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33929 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33966 | 10 | — | 0520-settings.js |
| fitBar | 33982 | 8 | — | 0520-settings.js |
| fitEntry | 34000 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34016 | 10 | — | 0520-settings.js |
| precisionSheet | 34027 | 14 | — | 0520-settings.js |
| cycle | 34041 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34067 | 5 | — | 0530-about.js |
| shareApp | 34073 | 6 | — | 0530-about.js |
| sendFeedback | 34081 | 9 | — | 0530-about.js |
| openAbout | 34090 | 51 | — | 0530-about.js |
| loadLicenses | 34142 | 10 | — | 0530-about.js |
| openLicenses | 34152 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34182 | 1 | — | 0540-pro.js |
| proPrompt | 34188 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34225 | 5 | — | 0540-pro.js |
| openTerms | 34233 | 1 | — | 0540-pro.js |
| cautionLine | 34239 | 4 | — | 0540-pro.js |
| joinSentences | 34244 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34249 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34261 | 1 | — | 0540-pro.js |
| PRO_LINE | 34263 | 24 | — | 0540-pro.js |
| PRO_INFO | 34288 | 32 | — | 0540-pro.js |
| proFeatures | 34324 | 7 | — | 0540-pro.js |
| proIco | 34354 | 6 | — | 0540-pro.js |
| freeFeatures | 34361 | 6 | — | 0540-pro.js |
| openPro | 34367 | 7 | — | 0540-pro.js |
| proStrip | 34378 | 18 | — | 0540-pro.js |
| fillPro | 34396 | 78 | — | 0540-pro.js |
| buyPro | 34474 | 4 | — | 0540-pro.js |
| restorePro | 34478 | 5 | — | 0540-pro.js |
| proChanged | 34484 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34500 | 30 | — | 0550-export.js |
| plainNumber | 34535 | 4 | — | 0550-export.js |
| clearHistImport | 34547 | 4 | histImport | 0550-export.js |
| importHistory | 34551 | 6 | histImport | 0550-export.js |
| csvContext | 34572 | 6 | — | 0550-export.js |
| readContext | 34578 | 13 | — | 0550-export.js |
| mapSnapshot | 34591 | 1 | — | 0550-export.js |
| fitFormOk | 34596 | 1 | — | 0550-export.js |
| histArith | 34602 | 28 | — | 0550-export.js |
| histValueOk | 34630 | 1 | — | 0550-export.js |
| histDec | 34638 | 1 | — | 0550-export.js |
| histKindCell | 34646 | 1 | — | 0550-export.js |
| histValueCell | 34653 | 1 | — | 0550-export.js |
| histSolFits | 34656 | 9 | — | 0550-export.js |
| histValueFits | 34668 | 21 | — | 0550-export.js |
| histToolFromFile | 34693 | 15 | — | 0550-export.js |
| histKeyExpr | 34709 | 1 | — | 0550-export.js |
| histFromComma | 34711 | 7 | — | 0550-export.js |
| histFromFile | 34722 | 6 | — | 0550-export.js |
| histExprFromFile | 34731 | 4 | — | 0550-export.js |
| histMinute | 34737 | 1 | — | 0550-export.js |
| histFileSame | 34750 | 23 | — | 0550-export.js |
| histAnswerKey | 34776 | 6 | — | 0550-export.js |
| histSameLine | 34785 | 2 | — | 0550-export.js |
| renumberRead | 34791 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34806 | 6 | — | 0550-export.js |
| parseHistoryFile | 34813 | 91 | — | 0550-export.js |
| histCsvKey | 34929 | 1 | — | 0550-export.js |
| readHistoryFile | 34938 | 85 | histPinned | 0550-export.js |
| historyFileText | 35027 | 1 | — | 0550-export.js |
| exportHistory | 35030 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35061 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35066 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35074 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35084 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35090 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35099 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35117 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35147 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35170 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35177 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35212 | 7 | — | 0570-back-pause.js |
| resetKeys | 35223 | 5 | — | 0570-back-pause.js |
| resetSheet | 35228 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35253 | 12 | — | 0570-back-pause.js |
| undoReady | 35267 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35271 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35273 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35276 | 7 | — | 0570-back-pause.js |
| resetAll | 35283 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35313 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35319 | 10 | — | 0570-back-pause.js |
| resetUndo | 35329 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35389 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35398 | 4 | — | 0570-back-pause.js |
| plainObj | 35402 | 1 | — | 0570-back-pause.js |
| keptInner | 35404 | 1 | — | 0570-back-pause.js |
| nameOk | 35406 | 1 | — | 0570-back-pause.js |
| textOk | 35407 | 1 | — | 0570-back-pause.js |
| defVarOk | 35408 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35409 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35412 | 2 | — | 0570-back-pause.js |
| backupValue | 35415 | 53 | — | 0570-back-pause.js |
| backupCheck | 35471 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35520 | 4 | — | 0570-back-pause.js |
| utf8Size | 35545 | 10 | — | 0570-back-pause.js |
| megabytes | 35555 | 1 | — | 0570-back-pause.js |
| groupedInt | 35556 | 1 | — | 0570-back-pause.js |
| backupOver | 35558 | 35 | — | 0570-back-pause.js |
| backupData | 35594 | 23 | — | 0570-back-pause.js |
| backupExport | 35617 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35654 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35668 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35686 | 13 | — | 0570-back-pause.js |
| backupArrived | 35700 | 7 | — | 0570-back-pause.js |
| backupSheet | 35708 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35738 | 12 | — | 0570-back-pause.js |
| backupApply | 35750 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35798 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35799 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35832 | 3 | — | 0580-boot.js |
| activeSkin | 35835 | 1 | — | 0580-boot.js |
| skinFace | 35837 | 6 | — | 0580-boot.js |
| openSettingAt | 35844 | 8 | — | 0580-boot.js |
| openThemes | 35853 | 5 | — | 0580-boot.js |
| closeSkinTip | 35863 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35864 | 21 | skinTip | 0580-boot.js |
| tellBars | 35888 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35898 | 7 | — | 0580-boot.js |
| addKeyHint | 35906 | 4 | — | 0580-boot.js |
| syncKeyHints | 35910 | 6 | — | 0580-boot.js |
| fitKeyHints | 35918 | 13 | — | 0580-boot.js |
| applyTheme | 35932 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35963 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35987 | 20 | — | 0580-boot.js |
| chooseLanguage | 36010 | 5 | — | 0580-boot.js |
| langAutoLabel | 36016 | 5 | — | 0580-boot.js |
| langAutoNote | 36021 | 1 | — | 0580-boot.js |
| setLanguage | 36022 | 25 | — | 0580-boot.js |
| boot | 36071 | 28 | — | 0580-boot.js |
| startupMark | 36104 | 8 | — | 0580-boot.js |
| startEngine | 36112 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
