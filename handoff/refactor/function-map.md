# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,101、ページの関数の一番上の関数 1,579、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22456 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30226 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29264 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23829 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22200 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5090 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27126 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25250 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16023 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33659 | 202 | settings | 0520-settings.js |
| openPlot | 13192 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21286 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24468 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31935 | 191 | tools | 0480-tools-1.js |
| openWhole | 8714 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18609 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20280 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19371 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16246 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21078 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30963 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28864 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11001 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25557 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31693 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16811 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15768 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15523 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13869 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20752 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11163 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27356 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10454 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25730 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7863 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25858 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29137 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 46 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 12049 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35729 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5067 | 3 | 2 | commit, commitWork |
| stopping | 5067 | 3 | 2 | commit, commitWork |
| skinTip | 35794 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5067 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11509 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12049 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34476 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 45 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3085 | 11 | 1 | startEngine |
| ansNos | 1416 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2067 | 6 | 1 | foldKeys |
| dualKeys | 2023 | 5 | 1 | applyDualKeys |
| histTouching | 1550 | 4 | 1 | histTouchEnd |
| rpnKeys | 1976 | 4 | 1 | buildKeypad |
| digitsSeen | 26571 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33989 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2195 | 2 | 1 | progBand |
| previewTimer | 3085 | 2 | 1 | exprChanged |
| busyTimer | 5067 | 2 | 1 | commitWork |
| flashTimer | 5361 | 2 | 1 | flashRecorded |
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
| previewRefs | 3386 | 9 | — | 0090-elements-2.js |
| runPreview | 3395 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3430 | 16 | — | 0090-elements-2.js |
| shownText | 3447 | 6 | — | 0090-elements-2.js |
| displayResult | 3453 | 6 | — | 0090-elements-2.js |
| copyResultText | 3461 | 5 | — | 0090-elements-2.js |
| latexOf | 3469 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3503 | 20 | — | 0090-elements-2.js |
| ungroupText | 3525 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3531 | 4 | — | 0090-elements-2.js |
| resultText | 3535 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3546 | 40 | — | 0090-elements-2.js |
| supText | 3599 | 1 | — | 0090-elements-2.js |
| topApprox | 3601 | 13 | — | 0090-elements-2.js |
| resultLines | 3615 | 7 | — | 0090-elements-2.js |
| hasUnits | 3623 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3628 | 7 | — | 0090-elements-2.js |
| numberNodes | 3638 | 41 | — | 0090-elements-2.js |
| plainInto | 3680 | 13 | — | 0090-elements-2.js |
| groupText | 3699 | 14 | — | 0090-elements-2.js |
| mathWords | 3717 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3781 | 8 | — | 0090-elements-2.js |
| mjLoad | 3795 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3815 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3852 | 7 | — | 0090-elements-2.js |
| showResult | 3859 | 20 | — | 0090-elements-2.js |
| showReply | 3879 | 1 | — | 0090-elements-2.js |
| fitLines | 3882 | 27 | — | 0090-elements-2.js |
| mathResult | 3915 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4055 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4056 | 6 | — | 0090-elements-2.js |
| endsOpen | 4063 | 1 | — | 0090-elements-2.js |
| localMessage | 4064 | 13 | — | 0090-elements-2.js |
| sayable | 4085 | 1 | — | 0090-elements-2.js |
| POLE | 4086 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4087 | 1 | — | 0090-elements-2.js |
| typedCall | 4089 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4100 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4113 | 1 | — | 0100-giac-1.js |
| casKind | 4114 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4133 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4145 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4155 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4165 | 10 | — | 0100-giac-1.js |
| casHint | 4176 | 13 | — | 0100-giac-1.js |
| casLoad | 4192 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4196 | 9 | — | 0100-giac-1.js |
| casFailText | 4207 | 1 | — | 0100-giac-1.js |
| casPlain | 4214 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4215 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4220 | 6 | — | 0100-giac-1.js |
| casSame | 4228 | 5 | — | 0100-giac-1.js |
| casNum | 4249 | 6 | — | 0100-giac-1.js |
| casClose | 4257 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4262 | 1 | — | 0100-giac-1.js |
| listOf | 4263 | 1 | — | 0100-giac-1.js |
| casCheck | 4264 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4372 | 5 | — | 0100-giac-1.js |
| casDefinite | 4382 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4434 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4466 | 23 | — | 0100-giac-1.js |
| topSplit | 4490 | 9 | — | 0100-giac-1.js |
| casAngled | 4505 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4511 | 12 | — | 0100-giac-1.js |
| casTry | 4523 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4658 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4677 | 65 | — | 0100-giac-1.js |
| topArgs | 4743 | 10 | — | 0100-giac-1.js |
| engineForm | 4757 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4758 | 77 | — | 0100-giac-1.js |
| exactAgain | 4846 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4857 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4894 | 15 | — | 0100-giac-1.js |
| quantityName | 4909 | 1 | — | 0100-giac-1.js |
| dimText | 4911 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4923 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4928 | 25 | — | 0100-giac-1.js |
| showPreview | 4961 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4973 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4974 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4975 | 36 | — | 0100-giac-1.js |
| inchHint | 5014 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5025 | 1 | — | 0100-giac-1.js |
| symbolNote | 5028 | 20 | — | 0100-giac-1.js |
| inchNote | 5048 | 11 | — | 0100-giac-1.js |
| cutMessage | 5060 | 6 | — | 0100-giac-1.js |
| commit | 5078 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5090 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5355 | 1 | — | 0100-giac-1.js |
| keptStale | 5356 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5358 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5362 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5369 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5413 | 19 | — | 0100-giac-1.js |
| releaseKept | 5434 | 31 | kept | 0100-giac-1.js |
| keptCut | 5470 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5518 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5541 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5551 | 16 | — | 0100-giac-1.js |
| definitionMade | 5567 | 27 | — | 0100-giac-1.js |
| setInput | 5594 | 8 | — | 0100-giac-1.js |
| hasAns | 5608 | 1 | — | 0110-giac-2.js |
| ansResolved | 5609 | 13 | — | 0110-giac-2.js |
| ansAgain | 5627 | 22 | ansLater | 0110-giac-2.js |
| announce | 5672 | 7 | — | 0110-giac-2.js |
| formBoxes | 5705 | 1 | — | 0110-giac-2.js |
| cfRow | 5707 | 1 | — | 0110-giac-2.js |
| cfCol | 5708 | 1 | — | 0110-giac-2.js |
| cfOp | 5709 | 1 | — | 0110-giac-2.js |
| cfBig | 5710 | 1 | — | 0110-giac-2.js |
| cfT | 5711 | 1 | — | 0110-giac-2.js |
| cfLbl | 5712 | 1 | — | 0110-giac-2.js |
| textWidth | 5812 | 1 | — | 0110-giac-2.js |
| cfTeX | 5814 | 1 | — | 0110-giac-2.js |
| renderTeX | 5815 | 4 | — | 0110-giac-2.js |
| scanBox | 5823 | 11 | — | 0110-giac-2.js |
| boxText | 5835 | 5 | — | 0110-giac-2.js |
| isName | 5840 | 1 | — | 0110-giac-2.js |
| asUnknown | 5843 | 5 | — | 0110-giac-2.js |
| formUnknown | 5851 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5853 | 9 | — | 0110-giac-2.js |
| formVar | 5863 | 5 | — | 0110-giac-2.js |
| formValue | 5868 | 10 | — | 0110-giac-2.js |
| eqNames | 5879 | 4 | — | 0110-giac-2.js |
| countEq | 5883 | 1 | — | 0110-giac-2.js |
| formProblems | 5885 | 36 | — | 0110-giac-2.js |
| formMissing | 5922 | 9 | — | 0110-giac-2.js |
| openForm | 5932 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6055 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6117 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6141 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6191 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6195 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6230 | 7 | — | 0110-giac-2.js |
| showCellPos | 6237 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6242 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6270 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6280 | 1 | — | 0110-giac-2.js |
| buildEquations | 6281 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6315 | 2 | — | 0110-giac-2.js |
| removeEquation | 6317 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6328 | 6 | — | 0110-giac-2.js |
| eqSide | 6335 | 5 | — | 0110-giac-2.js |
| solveExpr | 6340 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6354 | 4 | — | 0110-giac-2.js |
| closeForm | 6358 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6370 | 4 | — | 0110-giac-2.js |
| focusBox | 6377 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6386 | 11 | — | 0110-giac-2.js |
| formEnter | 6400 | 17 | — | 0110-giac-2.js |
| formChanged | 6417 | 67 | — | 0110-giac-2.js |
| revealResult | 6488 | 14 | — | 0110-giac-2.js |
| formInsert | 6503 | 17 | — | 0110-giac-2.js |
| formCalculate | 6520 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6553 | 8 | — | 0110-giac-2.js |
| formRestore | 6561 | 8 | — | 0110-giac-2.js |
| formRemember | 6570 | 19 | — | 0110-giac-2.js |
| keepDraft | 6592 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6597 | 5 | — | 0110-giac-2.js |
| formStep | 6603 | 14 | — | 0110-giac-2.js |
| formClear | 6617 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6628 | 23 | — | 0110-giac-2.js |
| matrixCells | 6652 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6662 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6675 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6692 | 11 | — | 0110-giac-2.js |
| pasteValue | 6705 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6713 | 10 | — | 0110-giac-2.js |
| pastedValues | 6724 | 12 | — | 0110-giac-2.js |
| pasteText | 6738 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6744 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6811 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6820 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6849 | 27 | — | 0110-giac-2.js |
| parseBlock | 6876 | 17 | — | 0110-giac-2.js |
| formPaste | 6893 | 42 | — | 0110-giac-2.js |
| splitTop | 6937 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6948 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6991 | 8 | — | 0110-giac-2.js |
| hasX | 7005 | 1 | — | 0110-giac-2.js |
| hasVar | 7006 | 1 | — | 0110-giac-2.js |
| r6 | 7007 | 1 | — | 0110-giac-2.js |
| eqVars | 7008 | 4 | — | 0110-giac-2.js |
| formGraphable | 7012 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7032 | 11 | — | 0110-giac-2.js |
| around | 7043 | 1 | — | 0110-giac-2.js |
| pairText | 7044 | 1 | — | 0110-giac-2.js |
| formGraph | 7045 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7129 | 11 | — | 0120-giac-3.js |
| plotSystem | 7141 | 15 | — | 0120-giac-3.js |
| matrixRows | 7167 | 15 | — | 0120-giac-3.js |
| graphRoute | 7182 | 32 | — | 0120-giac-3.js |
| graphOf | 7214 | 23 | — | 0120-giac-3.js |
| graphLabel | 7238 | 2 | — | 0120-giac-3.js |
| plottable | 7245 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7254 | 1 | — | 0120-giac-3.js |
| beforeClose | 7256 | 4 | — | 0120-giac-3.js |
| selectBox | 7262 | 17 | — | 0120-giac-3.js |
| firstPart | 7281 | 5 | — | 0120-giac-3.js |
| referenceParts | 7299 | 1 | — | 0120-giac-3.js |
| referenceText | 7300 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7301 | 1 | — | 0120-giac-3.js |
| lineRefs | 7303 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7304 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7326 | 16 | — | 0120-giac-3.js |
| rowValue | 7347 | 7 | — | 0120-giac-3.js |
| insertText | 7357 | 7 | — | 0120-giac-3.js |
| wrapValue | 7364 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7378 | 7 | — | 0120-giac-3.js |
| roundHowText | 7386 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7392 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7417 | 4 | — | 0120-giac-3.js |
| halfUlp | 7422 | 5 | — | 0120-giac-3.js |
| keptValue | 7434 | 7 | — | 0120-giac-3.js |
| applyUnc | 7443 | 10 | — | 0120-giac-3.js |
| settlePM | 7457 | 1 | — | 0120-giac-3.js |
| settleUnc | 7462 | 21 | — | 0120-giac-3.js |
| pmRight | 7501 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7502 | 1 | — | 0120-giac-3.js |
| lossKind | 7503 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7518 | 1 | — | 0120-giac-3.js |
| lossFound | 7521 | 17 | — | 0120-giac-3.js |
| settleLoss | 7540 | 31 | — | 0120-giac-3.js |
| lossPreview | 7573 | 6 | — | 0120-giac-3.js |
| decParts | 7581 | 6 | — | 0120-giac-3.js |
| sigDigits | 7588 | 1 | — | 0120-giac-3.js |
| roundSig | 7590 | 12 | — | 0120-giac-3.js |
| decAgree | 7603 | 7 | — | 0120-giac-3.js |
| curPrecision | 7611 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7615 | 1 | — | 0120-giac-3.js |
| ansBack | 7631 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7650 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7653 | 1 | — | 0120-giac-3.js |
| bigTried | 7654 | 1 | — | 0120-giac-3.js |
| hpGet | 7655 | 1 | — | 0120-giac-3.js |
| selUnc | 7659 | 5 | — | 0120-giac-3.js |
| lineUsable | 7665 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7667 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7671 | 5 | — | 0120-giac-3.js |
| refApprox | 7677 | 10 | — | 0120-giac-3.js |
| refineRefs | 7691 | 30 | — | 0120-giac-3.js |
| lineAgain | 7726 | 1 | — | 0120-giac-3.js |
| bigExact | 7727 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7769 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7781 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7787 | 4 | — | 0120-giac-3.js |
| insertResult | 7792 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7830 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7839 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7841 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7847 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7848 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7856 | 1 | — | 0120-giac-3.js |
| renderHistory | 7864 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7903 | 4 | — | 0120-giac-3.js |
| drawOlder | 7907 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7922 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7926 | 12 | — | 0120-giac-3.js |
| historyItem | 7939 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8002 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8028 | 16 | — | 0120-giac-3.js |
| oneItems | 8049 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8050 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8051 | 11 | — | 0120-giac-3.js |
| oneLines | 8062 | 14 | — | 0120-giac-3.js |
| edgeFade | 8078 | 6 | — | 0120-giac-3.js |
| fadeSel | 8088 | 1 | — | 0120-giac-3.js |
| fadesIn | 8089 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8102 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8111 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8137 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8188 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8189 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8197 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8231 | 89 | — | 0120-giac-3.js |
| functionOfX | 8323 | 8 | — | 0120-giac-3.js |
| outerParens | 8332 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8351 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8410 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8420 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8430 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8443 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8447 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8459 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8471 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8474 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8494 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8500 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8501 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8508 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8535 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8555 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8668 | 39 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8714 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8903 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8968 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9000 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9020 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10132 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10144 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10167 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10170 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10174 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10191 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10196 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10208 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10219 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10281 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10320 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10438 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10480 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10487 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10488 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10501 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10502 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10503 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10509 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10535 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10543 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10609 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10651 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10660 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10669 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10678 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10688 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10702 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10718 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10723 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10735 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10736 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10737 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10739 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10742 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10749 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10761 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10762 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10764 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10773 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10776 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10787 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10788 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10805 | 8 | — | 0150-a-line-of-the.js |
| memValue | 10817 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10831 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10832 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10834 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10881 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10899 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10907 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10928 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10929 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10940 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10953 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10987 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11001 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11155 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11164 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11182 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11191 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11212 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11218 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11239 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11245 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11255 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11270 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11302 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11307 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11346 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11371 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11415 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11482 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11490 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11510 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11515 | 14 | — | 0160-examples.js |
| runStarter | 11529 | 6 | nextOpts | 0160-examples.js |
| useExample | 11679 | 5 | — | 0160-examples.js |
| openExamples | 11684 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11718 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11753 | 7 | — | 0170-catalogs.js |
| catName | 11797 | 1 | — | 0170-catalogs.js |
| openCatalog | 11916 | 73 | — | 0170-catalogs.js |
| catalogRow | 11989 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12022 | 11 | — | 0170-catalogs.js |
| useItem | 12033 | 5 | — | 0170-catalogs.js |
| unitText | 12075 | 5 | — | 0170-catalogs.js |
| loadSugData | 12080 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12087 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12115 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12131 | 15 | — | 0170-catalogs.js |
| unitsIn | 12148 | 14 | — | 0170-catalogs.js |
| unitNote | 12162 | 1 | — | 0170-catalogs.js |
| conversionChips | 12164 | 13 | — | 0170-catalogs.js |
| nameChips | 12179 | 40 | — | 0170-catalogs.js |
| unitCategory | 12220 | 4 | — | 0170-catalogs.js |
| showSuggest | 12224 | 11 | — | 0170-catalogs.js |
| applySuggest | 12236 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12257 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12299 | 62 | — | 0170-catalogs.js |
| argContext | 12366 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12384 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12420 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12448 | 1 | — | 0180-plot.js |
| topParts | 12450 | 12 | — | 0180-plot.js |
| topEquals | 12463 | 9 | — | 0180-plot.js |
| lineItems | 12475 | 28 | — | 0180-plot.js |
| equal2dKey | 12507 | 1 | — | 0180-plot.js |
| equal2dFor | 12508 | 9 | — | 0180-plot.js |
| plotItems | 12517 | 7 | — | 0180-plot.js |
| itemDefines | 12527 | 1 | — | 0180-plot.js |
| boxKind | 12541 | 1 | — | 0180-plot.js |
| tRange | 12543 | 1 | — | 0180-plot.js |
| sampleCurve | 12545 | 27 | — | 0180-plot.js |
| marchCells | 12574 | 48 | — | 0180-plot.js |
| gridAxis | 12622 | 1 | — | 0180-plot.js |
| computeImplicit | 12624 | 50 | — | 0180-plot.js |
| implicitWindow | 12675 | 8 | — | 0180-plot.js |
| shownExpr | 12686 | 1 | — | 0180-plot.js |
| setItems | 12687 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12727 | 1 | — | 0190-sliders.js |
| sliderLetters | 12729 | 13 | — | 0190-sliders.js |
| withSliders | 12743 | 4 | — | 0190-sliders.js |
| sliderOf | 12750 | 9 | — | 0190-sliders.js |
| sliderSet | 12759 | 5 | — | 0190-sliders.js |
| sliderNum | 12765 | 5 | — | 0190-sliders.js |
| sliderValues | 12770 | 5 | — | 0190-sliders.js |
| sliderShown | 12775 | 1 | — | 0190-sliders.js |
| sliderBox | 12778 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12904 | 22 | — | 0190-sliders.js |
| sliderGif | 12928 | 39 | — | 0190-sliders.js |
| frameWithBand | 12968 | 12 | — | 0190-sliders.js |
| closedCurve | 12982 | 6 | — | 0190-sliders.js |
| selfCrossings | 12994 | 35 | — | 0190-sliders.js |
| crossesItself | 13029 | 38 | — | 0190-sliders.js |
| overlapShare | 13070 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13106 | 1 | — | 0190-sliders.js |
| curveValue | 13107 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13121 | 23 | — | 0190-sliders.js |
| computeCurves | 13144 | 9 | — | 0190-sliders.js |
| curvesBox | 13154 | 8 | — | 0190-sliders.js |
| drawCurves | 13162 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13182 | 10 | — | 0190-sliders.js |
| openPlot | 13192 | 197 | — | 0190-sliders.js |
| openPlotWith | 13397 | 30 | — | 0190-sliders.js |
| askEngine | 13433 | 4 | — | 0190-sliders.js |
| numValue | 13441 | 4 | — | 0190-sliders.js |
| exactText | 13446 | 4 | — | 0190-sliders.js |
| applyPending | 13451 | 45 | — | 0190-sliders.js |
| compute | 13496 | 92 | — | 0190-sliders.js |
| autoView | 13588 | 50 | — | 0190-sliders.js |
| ctlRoom | 13639 | 4 | — | 0190-sliders.js |
| withoutRoom | 13644 | 5 | — | 0190-sliders.js |
| gifRoom | 13650 | 5 | — | 0190-sliders.js |
| niceStep | 13655 | 6 | — | 0190-sliders.js |
| engineNum | 13662 | 3 | — | 0190-sliders.js |
| fmt | 13666 | 7 | — | 0190-sliders.js |
| gridValues | 13675 | 8 | — | 0190-sliders.js |
| viewOk | 13684 | 4 | — | 0190-sliders.js |
| draw | 13688 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13799 | 27 | — | 0190-sliders.js |
| shortValue | 13828 | 10 | — | 0190-sliders.js |
| zoom | 13838 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13869 | 134 | — | 0190-sliders.js |
| showPoint | 14003 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14029 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14078 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14079 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14084 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14100 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14104 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14105 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14120 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14147 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14157 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14178 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14230 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14234 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14237 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14246 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14257 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14268 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14279 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14303 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14316 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14337 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14344 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14351 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14370 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14390 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14403 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14430 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14432 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14437 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14460 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14479 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14502 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14508 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14515 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14534 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14560 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14572 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14585 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14592 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14593 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14595 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14596 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14602 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14619 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14646 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14714 | 56 | — | 0230-area.js |
| syncAreaBox | 14771 | 8 | — | 0230-area.js |
| setAreaOpen | 14781 | 11 | — | 0230-area.js |
| revToggled | 14794 | 11 | — | 0230-area.js |
| revFailed | 14813 | 6 | — | 0230-area.js |
| revLit | 14819 | 1 | — | 0230-area.js |
| revTo3d | 14820 | 25 | — | 0230-area.js |
| revHint | 14847 | 5 | — | 0230-area.js |
| revReady | 14854 | 7 | — | 0230-area.js |
| buildShapes | 14865 | 27 | — | 0230-area.js |
| buildShapes2d | 14892 | 1 | — | 0230-area.js |
| drawShape2d | 14895 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14906 | 19 | — | 0230-area.js |
| areaG | 14925 | 1 | — | 0230-area.js |
| areaTyped | 14929 | 1 | — | 0230-area.js |
| areaPairChanged | 14930 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14997 | 16 | — | 0230-area.js |
| findCrossings | 15015 | 32 | — | 0230-area.js |
| niceNumber | 15049 | 14 | — | 0230-area.js |
| short | 15063 | 1 | — | 0230-area.js |
| numberPart | 15065 | 4 | — | 0230-area.js |
| splitRoots | 15070 | 8 | — | 0230-area.js |
| computeArea | 15081 | 10 | — | 0230-area.js |
| areaKey | 15092 | 4 | — | 0230-area.js |
| showAreaMode | 15096 | 7 | — | 0230-area.js |
| setAreaMode | 15103 | 11 | — | 0230-area.js |
| revealArea | 15115 | 9 | — | 0230-area.js |
| computeAreaOnly | 15125 | 72 | — | 0230-area.js |
| numberPartVec | 15197 | 1 | — | 0230-area.js |
| seriesY | 15200 | 11 | — | 0230-area.js |
| drawArea | 15211 | 88 | — | 0230-area.js |
| fmtK | 15300 | 5 | — | 0230-area.js |
| revState | 15306 | 4 | — | 0230-area.js |
| revUndoable | 15310 | 12 | — | 0230-area.js |
| revRestore | 15322 | 7 | — | 0230-area.js |
| revOpen | 15330 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15349 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15350 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15352 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15357 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15367 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15370 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15383 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15417 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15424 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15432 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15452 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15462 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15466 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15521 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15523 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15661 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15688 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15768 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15912 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15944 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15957 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15973 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15974 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15976 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15988 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16001 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16008 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16012 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16023 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16229 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16246 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16412 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16430 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16433 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16457 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16477 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16484 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16509 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16522 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16588 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16702 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16737 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16750 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16780 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16802 | 1 | — | 0260-volume.js |
| shapeTo3d | 16804 | 7 | — | 0260-volume.js |
| buildVolume3d | 16811 | 143 | — | 0260-volume.js |
| volumeAuto | 16956 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16968 | 6 | — | 0260-volume.js |
| drawSphere | 16976 | 25 | — | 0260-volume.js |
| clearVolume | 17002 | 8 | — | 0260-volume.js |
| setVolumeShade | 17012 | 15 | — | 0260-volume.js |
| solidNow | 17035 | 7 | — | 0260-volume.js |
| showSolidValues | 17042 | 17 | — | 0260-volume.js |
| solidRefresh | 17060 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17065 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17072 | 30 | — | 0260-volume.js |
| volumeSetup | 17103 | 10 | — | 0260-volume.js |
| realRegion | 17123 | 9 | — | 0260-volume.js |
| findRealRegion | 17132 | 58 | — | 0260-volume.js |
| signChanges | 17191 | 9 | — | 0260-volume.js |
| polar | 17200 | 1 | — | 0260-volume.js |
| regionExpr | 17203 | 6 | — | 0260-volume.js |
| regionNumeric | 17211 | 10 | — | 0260-volume.js |
| regionDigits | 17222 | 1 | — | 0260-volume.js |
| regionExact | 17228 | 1 | — | 0260-volume.js |
| regionIntegral | 17231 | 9 | — | 0260-volume.js |
| aboutValue | 17241 | 1 | — | 0260-volume.js |
| computeVolume | 17244 | 32 | — | 0260-volume.js |
| encOffer | 17279 | 9 | — | 0260-volume.js |
| computeSurface | 17290 | 64 | — | 0260-volume.js |
| encD | 17377 | 1 | — | 0260-volume.js |
| encGrid | 17379 | 5 | — | 0260-volume.js |
| encParts | 17385 | 22 | — | 0260-volume.js |
| encEdge | 17409 | 14 | — | 0260-volume.js |
| nearSimples | 17424 | 12 | — | 0260-volume.js |
| nearSimple | 17436 | 1 | — | 0260-volume.js |
| shiftSq | 17438 | 1 | — | 0260-volume.js |
| encValues | 17440 | 1 | — | 0260-volume.js |
| encRound | 17442 | 39 | — | 0260-volume.js |
| encRect | 17483 | 33 | — | 0260-volume.js |
| encSum | 17518 | 28 | — | 0260-volume.js |
| encNumeric | 17548 | 6 | — | 0260-volume.js |
| encText | 17555 | 12 | — | 0260-volume.js |
| encExpr | 17569 | 13 | — | 0260-volume.js |
| encIntegral | 17584 | 20 | — | 0260-volume.js |
| encRegion | 17607 | 34 | — | 0260-volume.js |
| computeEnclosed | 17642 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17732 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17733 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17747 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17764 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17766 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17865 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17937 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17954 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17954 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17956 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17963 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17978 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17986 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17992 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18026 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18036 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18048 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18132 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18138 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18156 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18229 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18231 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18240 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18265 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18296 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18362 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18382 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18395 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18406 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18407 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18413 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18463 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18464 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18470 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18494 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18503 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18534 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18541 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18544 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18551 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18569 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18573 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18596 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18603 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18608 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18609 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18789 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18802 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18852 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18860 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18876 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18910 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18928 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18929 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18936 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18942 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18954 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18959 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18974 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18993 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19014 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19064 | 10 | — | 0290-3d-plot-1.js |
| labText | 19075 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19078 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19079 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19090 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19105 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19110 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19129 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19144 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19173 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19175 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19177 | 1 | — | 0290-3d-plot-1.js |
| digits | 19179 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19189 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19193 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19200 | 29 | — | 0290-3d-plot-1.js |
| digText | 19230 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19239 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19241 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19243 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19247 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19259 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19339 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19348 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19364 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19371 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19540 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19567 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19596 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19617 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19629 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19642 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19655 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19715 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19718 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19747 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19825 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19856 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19898 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19944 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19951 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19957 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19966 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19971 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19977 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19978 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19979 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19983 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19984 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19985 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19993 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20045 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20069 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20126 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20156 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20187 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20211 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20218 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20273 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20280 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20491 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20510 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20553 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20556 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20557 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20559 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20563 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20569 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20684 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20732 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20752 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20887 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20900 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20957 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21078 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21243 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21286 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21486 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21507 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21509 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21520 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21539 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21570 | 1 | — | 0310-3d-plot-3.js |
| pp | 21572 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21575 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21582 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21592 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21599 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21637 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21677 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21685 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21692 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21722 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21724 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21731 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21748 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21762 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21837 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21952 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22022 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22051 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22104 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22129 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22188 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22200 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22452 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22456 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23239 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23252 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23273 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23304 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23524 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23525 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23527 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23536 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23537 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23539 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23542 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23543 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23549 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23560 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23561 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23574 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23607 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23619 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23639 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23662 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23686 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23707 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23722 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23742 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23767 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23777 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23800 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23829 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24353 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24359 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24361 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24380 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24438 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24442 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24448 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24456 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24468 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24670 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24673 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24676 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24677 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24678 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24704 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24711 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24723 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24732 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24752 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24775 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24781 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24785 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24804 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24842 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24886 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24920 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24922 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24923 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24929 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24931 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24943 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24956 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24968 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24979 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24998 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25011 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25033 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25040 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25052 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25057 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25102 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25130 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25145 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25182 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25250 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25461 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25486 | 14 | — | 0380-user-definitions.js |
| noteNames | 25501 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25517 | 26 | — | 0380-user-definitions.js |
| renameDef | 25547 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25556 | 1 | — | 0380-user-definitions.js |
| openDefs | 25557 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25704 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25712 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25731 | 9 | — | 0390-exchange-rates.js |
| openRates | 25740 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25774 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25784 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25785 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25794 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25805 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25815 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25859 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25879 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25890 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25903 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25916 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25917 | 28 | — | 0400-history-search-selection.js |
| selKey | 25950 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25951 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25975 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26000 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26008 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26036 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26044 | 12 | — | 0400-history-search-selection.js |
| selMore | 26056 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26129 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26134 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26146 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26147 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26163 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26172 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26197 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26222 | 12 | — | 0410-memory-keys.js |
| showMemory | 26234 | 6 | — | 0410-memory-keys.js |
| memOp | 26246 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26263 | 3 | — | 0410-memory-keys.js |
| memAdd | 26266 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26316 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26333 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26343 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26349 | 5 | — | 0420-what-is-new.js |
| closeNews | 26356 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26357 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26402 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26425 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26426 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26429 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26440 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26442 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26471 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26481 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26486 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26495 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26545 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26547 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26563 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26572 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26581 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26599 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26621 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26639 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26648 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26665 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26668 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26674 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26683 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26693 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26704 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26727 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26748 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26749 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26763 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26769 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26775 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26790 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26894 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26901 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26929 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26935 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26944 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26951 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26960 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26965 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26970 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26971 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26972 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26981 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26986 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26997 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27004 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27028 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27031 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27048 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27079 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27086 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27089 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27092 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27096 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27107 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27126 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27341 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27359 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27361 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27369 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27372 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27381 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27388 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27395 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27423 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27424 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27428 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27440 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27454 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27516 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27549 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27638 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27651 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27684 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27747 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27749 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27785 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27792 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27794 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27795 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27797 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27797 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27798 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27800 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27802 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27803 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27806 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27810 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27810 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27812 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27813 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27814 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27816 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27818 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27831 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27837 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27840 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27841 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27845 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27906 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27916 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27926 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28029 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28104 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28154 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28227 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28267 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28272 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28278 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28336 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28343 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28345 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28365 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28366 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28367 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28369 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28372 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28373 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28419 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28434 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28438 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28444 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28450 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28496 | 1 | — | 0450-conversion.js |
| fuelFrom | 28497 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28500 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28519 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28521 | 5 | — | 0460-statistics-1.js |
| statNum | 28527 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28542 | 5 | — | 0460-statistics-1.js |
| statVal | 28551 | 4 | — | 0460-statistics-1.js |
| statPlain | 28563 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28574 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28586 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28598 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28611 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28618 | 4 | — | 0460-statistics-1.js |
| statMedian | 28628 | 1 | — | 0460-statistics-1.js |
| statSum | 28632 | 5 | — | 0460-statistics-1.js |
| statOne | 28638 | 17 | — | 0460-statistics-1.js |
| allSame | 28658 | 1 | — | 0460-statistics-1.js |
| statLine | 28661 | 17 | — | 0460-statistics-1.js |
| statR2 | 28680 | 10 | — | 0460-statistics-1.js |
| statModels | 28691 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28810 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28820 | 14 | — | 0460-statistics-1.js |
| slipKey | 28862 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28864 | 155 | — | 0460-statistics-1.js |
| importDecode | 29034 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29051 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29072 | 7 | — | 0460-statistics-1.js |
| importParse | 29080 | 33 | — | 0460-statistics-1.js |
| importFailText | 29113 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29124 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29139 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29214 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29238 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29244 | 2 | — | 0460-statistics-1.js |
| noteWord | 29248 | 1 | — | 0460-statistics-1.js |
| noteUses | 29250 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29264 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29931 | 9 | — | 0460-statistics-1.js |
| DISTS | 29941 | 7 | — | 0460-statistics-1.js |
| distCheck | 29950 | 7 | — | 0460-statistics-1.js |
| distPdf | 29958 | 14 | — | 0460-statistics-1.js |
| distMoments | 29993 | 7 | — | 0470-statistics-2.js |
| distRange | 30000 | 8 | — | 0470-statistics-2.js |
| distExpr | 30014 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30031 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30074 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30102 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30118 | 8 | — | 0470-statistics-2.js |
| tickNum | 30126 | 1 | — | 0470-statistics-2.js |
| binStep | 30130 | 10 | — | 0470-statistics-2.js |
| statPoly | 30141 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30162 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30164 | 1 | — | 0470-statistics-2.js |
| statsNow | 30170 | 1 | — | 0470-statistics-2.js |
| statsWith | 30177 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30189 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30212 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30226 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30963 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31328 | 1 | — | 0480-tools-1.js |
| toolMatches | 31329 | 6 | — | 0480-tools-1.js |
| toolTexts | 31340 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31353 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31362 | 4 | — | 0480-tools-1.js |
| toolMoment | 31371 | 1 | — | 0480-tools-1.js |
| toolCopy | 31372 | 1 | — | 0480-tools-1.js |
| toolKeep | 31373 | 1 | — | 0480-tools-1.js |
| toolMemo | 31375 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31376 | 1 | — | 0480-tools-1.js |
| itApi | 31377 | 8 | — | 0480-tools-1.js |
| loadCAD | 31386 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31392 | 4 | — | 0480-tools-1.js |
| cadApi | 31396 | 12 | — | 0480-tools-1.js |
| openCAD | 31408 | 4 | — | 0480-tools-1.js |
| pickCad | 31414 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31439 | 8 | — | 0480-tools-1.js |
| cadArrived | 31447 | 26 | — | 0480-tools-1.js |
| loadAR | 31474 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31477 | 4 | — | 0480-tools-1.js |
| arApi | 31483 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31490 | 3 | — | 0480-tools-1.js |
| loadTech | 31496 | 4 | — | 0480-tools-1.js |
| jsonOf | 31500 | 1 | — | 0480-tools-1.js |
| techApi | 31501 | 23 | — | 0480-tools-1.js |
| openTech | 31524 | 3 | — | 0480-tools-1.js |
| addToolLine | 31529 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31542 | 1 | — | 0480-tools-1.js |
| itKindOf | 31547 | 15 | — | 0480-tools-1.js |
| itWork | 31562 | 4 | — | 0480-tools-1.js |
| itPreview | 31567 | 8 | — | 0480-tools-1.js |
| itCommit | 31576 | 8 | — | 0480-tools-1.js |
| updateItBand | 31587 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31603 | 3 | — | 0480-tools-1.js |
| useTool | 31606 | 11 | — | 0480-tools-1.js |
| toolRow | 31617 | 5 | — | 0480-tools-1.js |
| openTools | 31622 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31665 | 2 | — | 0480-tools-1.js |
| PV | 31668 | 23 | — | 0480-tools-1.js |
| PHYS | 31693 | 144 | — | 0480-tools-1.js |
| sigDigits | 31838 | 8 | — | 0480-tools-1.js |
| sigRound | 31848 | 13 | — | 0480-tools-1.js |
| unitShow | 31862 | 1 | — | 0480-tools-1.js |
| supNum | 31863 | 1 | — | 0480-tools-1.js |
| unitDim | 31866 | 8 | — | 0480-tools-1.js |
| physValue | 31876 | 11 | — | 0480-tools-1.js |
| physParse | 31888 | 6 | — | 0480-tools-1.js |
| physSolve | 31895 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31935 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32134 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32135 | 1 | — | 0480-tools-1.js |
| prRng | 32138 | 5 | — | 0480-tools-1.js |
| prGcd | 32143 | 1 | — | 0480-tools-1.js |
| prQ | 32144 | 1 | — | 0480-tools-1.js |
| prQtext | 32145 | 1 | — | 0480-tools-1.js |
| prPoly | 32148 | 9 | — | 0480-tools-1.js |
| prMake | 32158 | 75 | — | 0480-tools-1.js |
| prSteps | 32234 | 1 | — | 0480-tools-1.js |
| prAsk | 32235 | 6 | — | 0480-tools-1.js |
| prAnswer | 32242 | 8 | — | 0480-tools-1.js |
| prParts | 32251 | 7 | — | 0480-tools-1.js |
| prJudge | 32259 | 23 | — | 0480-tools-1.js |
| prHint | 32283 | 11 | — | 0480-tools-1.js |
| prRedo | 32294 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32295 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32296 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32300 | 2 | — | 0480-tools-1.js |
| prIsIT | 32302 | 1 | — | 0480-tools-1.js |
| prSub | 32303 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32304 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32305 | 76 | — | 0480-tools-1.js |
| prAskIT | 32381 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32407 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32419 | 18 | — | 0480-tools-1.js |
| prHintIT | 32438 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32466 | 32 | — | 0480-tools-1.js |
| itGoName | 32614 | 6 | — | 0490-tools-2.js |
| itGo | 32620 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32625 | 23 | — | 0490-tools-2.js |
| openITIndex | 32648 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32662 | 13 | — | 0490-tools-2.js |
| prPrint | 32675 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32685 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32795 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32879 | 1 | — | 0490-tools-2.js |
| cardOf | 32888 | 1 | — | 0490-tools-2.js |
| levelName | 32889 | 1 | — | 0490-tools-2.js |
| openLearn | 32890 | 30 | — | 0490-tools-2.js |
| cardGraph | 32921 | 34 | — | 0490-tools-2.js |
| cardExample | 32958 | 18 | — | 0490-tools-2.js |
| cardSection | 32976 | 1 | — | 0490-tools-2.js |
| symLearned | 32993 | 1 | — | 0490-tools-2.js |
| symDictInto | 32994 | 26 | — | 0490-tools-2.js |
| symExample | 33022 | 5 | — | 0490-tools-2.js |
| symSlider | 33028 | 25 | — | 0490-tools-2.js |
| openSymCard | 33054 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33081 | 33 | — | 0490-tools-2.js |
| openCard | 33115 | 34 | — | 0490-tools-2.js |
| autoArgs | 33150 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33160 | 27 | — | 0490-tools-2.js |
| keyWhere | 33191 | 8 | — | 0490-tools-2.js |
| howShown | 33199 | 1 | — | 0490-tools-2.js |
| howGo | 33200 | 1 | — | 0490-tools-2.js |
| howRow | 33201 | 9 | — | 0490-tools-2.js |
| cardForLine | 33211 | 24 | — | 0490-tools-2.js |
| cardKeys | 33236 | 1 | — | 0490-tools-2.js |
| cardHow | 33241 | 7 | — | 0490-tools-2.js |
| lsE | 33249 | 1 | — | 0490-tools-2.js |
| lsS | 33250 | 1 | — | 0490-tools-2.js |
| lessonFill | 33261 | 10 | — | 0490-tools-2.js |
| prHow | 33272 | 1 | — | 0490-tools-2.js |
| unitSheet | 33275 | 10 | — | 0490-tools-2.js |
| newestLine | 33288 | 1 | — | 0490-tools-2.js |
| openToolId | 33289 | 1 | — | 0490-tools-2.js |
| open3dTry | 33290 | 7 | — | 0490-tools-2.js |
| needLine | 33297 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33298 | 36 | — | 0490-tools-2.js |
| openAppCard | 33334 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33353 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33358 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33366 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33378 | 8 | — | 0500-lists.js |
| openLists | 33386 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33396 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33455 | 2 | — | 0510-result-actions.js |
| copyActs | 33457 | 1 | — | 0510-result-actions.js |
| valueSheet | 33458 | 6 | — | 0510-result-actions.js |
| resultSheet | 33466 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33480 | 7 | — | 0510-result-actions.js |
| keepResult | 33492 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33659 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33861 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33898 | 10 | — | 0520-settings.js |
| fitBar | 33914 | 8 | — | 0520-settings.js |
| fitEntry | 33932 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33948 | 10 | — | 0520-settings.js |
| precisionSheet | 33959 | 14 | — | 0520-settings.js |
| cycle | 33973 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33999 | 5 | — | 0530-about.js |
| shareApp | 34005 | 6 | — | 0530-about.js |
| sendFeedback | 34013 | 9 | — | 0530-about.js |
| openAbout | 34022 | 51 | — | 0530-about.js |
| loadLicenses | 34074 | 10 | — | 0530-about.js |
| openLicenses | 34084 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34114 | 1 | — | 0540-pro.js |
| proPrompt | 34120 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34157 | 5 | — | 0540-pro.js |
| openTerms | 34165 | 1 | — | 0540-pro.js |
| cautionLine | 34171 | 4 | — | 0540-pro.js |
| joinSentences | 34176 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34181 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34193 | 1 | — | 0540-pro.js |
| PRO_LINE | 34195 | 24 | — | 0540-pro.js |
| PRO_INFO | 34220 | 32 | — | 0540-pro.js |
| proFeatures | 34256 | 7 | — | 0540-pro.js |
| proIco | 34286 | 6 | — | 0540-pro.js |
| freeFeatures | 34293 | 6 | — | 0540-pro.js |
| openPro | 34299 | 7 | — | 0540-pro.js |
| proStrip | 34310 | 18 | — | 0540-pro.js |
| fillPro | 34328 | 78 | — | 0540-pro.js |
| buyPro | 34406 | 4 | — | 0540-pro.js |
| restorePro | 34410 | 5 | — | 0540-pro.js |
| proChanged | 34416 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34432 | 30 | — | 0550-export.js |
| plainNumber | 34467 | 4 | — | 0550-export.js |
| clearHistImport | 34479 | 4 | histImport | 0550-export.js |
| importHistory | 34483 | 6 | histImport | 0550-export.js |
| csvContext | 34504 | 6 | — | 0550-export.js |
| readContext | 34510 | 13 | — | 0550-export.js |
| mapSnapshot | 34523 | 1 | — | 0550-export.js |
| fitFormOk | 34528 | 1 | — | 0550-export.js |
| histArith | 34534 | 28 | — | 0550-export.js |
| histValueOk | 34562 | 1 | — | 0550-export.js |
| histDec | 34570 | 1 | — | 0550-export.js |
| histKindCell | 34578 | 1 | — | 0550-export.js |
| histValueCell | 34585 | 1 | — | 0550-export.js |
| histSolFits | 34588 | 9 | — | 0550-export.js |
| histValueFits | 34600 | 21 | — | 0550-export.js |
| histToolFromFile | 34625 | 15 | — | 0550-export.js |
| histKeyExpr | 34641 | 1 | — | 0550-export.js |
| histFromComma | 34643 | 7 | — | 0550-export.js |
| histFromFile | 34654 | 6 | — | 0550-export.js |
| histExprFromFile | 34663 | 4 | — | 0550-export.js |
| histMinute | 34669 | 1 | — | 0550-export.js |
| histFileSame | 34682 | 23 | — | 0550-export.js |
| histAnswerKey | 34708 | 6 | — | 0550-export.js |
| histSameLine | 34717 | 2 | — | 0550-export.js |
| renumberRead | 34723 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34738 | 6 | — | 0550-export.js |
| parseHistoryFile | 34745 | 91 | — | 0550-export.js |
| histCsvKey | 34861 | 1 | — | 0550-export.js |
| readHistoryFile | 34870 | 85 | histPinned | 0550-export.js |
| historyFileText | 34959 | 1 | — | 0550-export.js |
| exportHistory | 34962 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34993 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34998 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35006 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35016 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35022 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35031 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35049 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35079 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35102 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35109 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35144 | 7 | — | 0570-back-pause.js |
| resetKeys | 35155 | 5 | — | 0570-back-pause.js |
| resetSheet | 35160 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35185 | 12 | — | 0570-back-pause.js |
| undoReady | 35199 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35203 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35205 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35208 | 7 | — | 0570-back-pause.js |
| resetAll | 35215 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35245 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35251 | 10 | — | 0570-back-pause.js |
| resetUndo | 35261 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35321 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35330 | 4 | — | 0570-back-pause.js |
| plainObj | 35334 | 1 | — | 0570-back-pause.js |
| keptInner | 35336 | 1 | — | 0570-back-pause.js |
| nameOk | 35338 | 1 | — | 0570-back-pause.js |
| textOk | 35339 | 1 | — | 0570-back-pause.js |
| defVarOk | 35340 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35341 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35344 | 2 | — | 0570-back-pause.js |
| backupValue | 35347 | 53 | — | 0570-back-pause.js |
| backupCheck | 35403 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35452 | 4 | — | 0570-back-pause.js |
| utf8Size | 35477 | 10 | — | 0570-back-pause.js |
| megabytes | 35487 | 1 | — | 0570-back-pause.js |
| groupedInt | 35488 | 1 | — | 0570-back-pause.js |
| backupOver | 35490 | 35 | — | 0570-back-pause.js |
| backupData | 35526 | 23 | — | 0570-back-pause.js |
| backupExport | 35549 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35586 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35600 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35618 | 13 | — | 0570-back-pause.js |
| backupArrived | 35632 | 7 | — | 0570-back-pause.js |
| backupSheet | 35640 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35670 | 12 | — | 0570-back-pause.js |
| backupApply | 35682 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35730 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35731 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35764 | 3 | — | 0580-boot.js |
| activeSkin | 35767 | 1 | — | 0580-boot.js |
| skinFace | 35769 | 6 | — | 0580-boot.js |
| openSettingAt | 35776 | 8 | — | 0580-boot.js |
| openThemes | 35785 | 5 | — | 0580-boot.js |
| closeSkinTip | 35795 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35796 | 21 | skinTip | 0580-boot.js |
| tellBars | 35820 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35830 | 7 | — | 0580-boot.js |
| addKeyHint | 35838 | 4 | — | 0580-boot.js |
| syncKeyHints | 35842 | 6 | — | 0580-boot.js |
| fitKeyHints | 35850 | 13 | — | 0580-boot.js |
| applyTheme | 35864 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35895 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35919 | 20 | — | 0580-boot.js |
| chooseLanguage | 35942 | 5 | — | 0580-boot.js |
| langAutoLabel | 35948 | 5 | — | 0580-boot.js |
| langAutoNote | 35953 | 1 | — | 0580-boot.js |
| setLanguage | 35954 | 25 | — | 0580-boot.js |
| boot | 36003 | 28 | — | 0580-boot.js |
| startupMark | 36036 | 8 | — | 0580-boot.js |
| startEngine | 36044 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
