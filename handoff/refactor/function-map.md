# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,046、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22403 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30172 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29210 | 662 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23776 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22147 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5069 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27073 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25197 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15970 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33605 | 202 | settings | 0520-settings.js |
| openPlot | 13139 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21233 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24415 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31881 | 191 | tools | 0480-tools-1.js |
| openWhole | 8682 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18556 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20227 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19318 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16193 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21025 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30909 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28811 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10954 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25504 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31639 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16758 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15715 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15470 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13816 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20699 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11116 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1527 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2517 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27303 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1399 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10418 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1534 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2023 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2258 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25677 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7836 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2482 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25805 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29084 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1531 | 45 | 2 | keepLine, releaseKept |
| histSel | 1507 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1536 | 7 | 2 | liveCell, liveCellOff |
| page | 1818 | 7 | 2 | setPage, settingsChanged |
| sugData | 11996 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35674 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1507 | 4 | 2 | closeNews, showNews |
| memory | 1509 | 4 | 2 | memAdd, memOp |
| fromBand | 1537 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5046 | 3 | 2 | commit, commitWork |
| stopping | 5046 | 3 | 2 | commit, commitWork |
| skinTip | 35739 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1507 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1536 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1607 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1535 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5046 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11456 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11996 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34421 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26518 | 4 | 1 | digitsMark |
| histReveal | 1540 | 3 | 1 | revealHistLine |
| pinch | 1667 | 3 | 1 | bindPinch |
| engineName | 33934 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1535 | 2 | 1 | showPreview |
| progEl | 2195 | 2 | 1 | progBand |
| previewTimer | 3085 | 2 | 1 | exprChanged |
| busyTimer | 5046 | 2 | 1 | commitWork |
| flashTimer | 5340 | 2 | 1 | flashRecorded |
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
| runPreview | 3373 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3410 | 16 | — | 0090-elements-2.js |
| shownText | 3427 | 6 | — | 0090-elements-2.js |
| displayResult | 3433 | 6 | — | 0090-elements-2.js |
| copyResultText | 3441 | 5 | — | 0090-elements-2.js |
| latexOf | 3449 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3483 | 20 | — | 0090-elements-2.js |
| ungroupText | 3505 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3511 | 4 | — | 0090-elements-2.js |
| resultText | 3515 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3526 | 40 | — | 0090-elements-2.js |
| supText | 3579 | 1 | — | 0090-elements-2.js |
| topApprox | 3581 | 13 | — | 0090-elements-2.js |
| resultLines | 3595 | 7 | — | 0090-elements-2.js |
| hasUnits | 3603 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3608 | 7 | — | 0090-elements-2.js |
| numberNodes | 3618 | 41 | — | 0090-elements-2.js |
| plainInto | 3660 | 13 | — | 0090-elements-2.js |
| groupText | 3679 | 14 | — | 0090-elements-2.js |
| mathWords | 3697 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3761 | 8 | — | 0090-elements-2.js |
| mjLoad | 3775 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3795 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3832 | 7 | — | 0090-elements-2.js |
| showResult | 3839 | 20 | — | 0090-elements-2.js |
| fitLines | 3861 | 27 | — | 0090-elements-2.js |
| mathResult | 3894 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4034 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4035 | 6 | — | 0090-elements-2.js |
| endsOpen | 4042 | 1 | — | 0090-elements-2.js |
| localMessage | 4043 | 13 | — | 0090-elements-2.js |
| sayable | 4064 | 1 | — | 0090-elements-2.js |
| POLE | 4065 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4066 | 1 | — | 0090-elements-2.js |
| typedCall | 4068 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4079 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4092 | 1 | — | 0100-giac-1.js |
| casKind | 4093 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4112 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4124 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4134 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4144 | 10 | — | 0100-giac-1.js |
| casHint | 4155 | 13 | — | 0100-giac-1.js |
| casLoad | 4171 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4175 | 9 | — | 0100-giac-1.js |
| casFailText | 4186 | 1 | — | 0100-giac-1.js |
| casPlain | 4193 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4194 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4199 | 6 | — | 0100-giac-1.js |
| casSame | 4207 | 5 | — | 0100-giac-1.js |
| casNum | 4228 | 6 | — | 0100-giac-1.js |
| casClose | 4236 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4241 | 1 | — | 0100-giac-1.js |
| listOf | 4242 | 1 | — | 0100-giac-1.js |
| casCheck | 4243 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4351 | 5 | — | 0100-giac-1.js |
| casDefinite | 4361 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4413 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4445 | 23 | — | 0100-giac-1.js |
| topSplit | 4469 | 9 | — | 0100-giac-1.js |
| casAngled | 4484 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4490 | 12 | — | 0100-giac-1.js |
| casTry | 4502 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4637 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4656 | 65 | — | 0100-giac-1.js |
| topArgs | 4722 | 10 | — | 0100-giac-1.js |
| engineForm | 4736 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4737 | 77 | — | 0100-giac-1.js |
| exactAgain | 4825 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4836 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4873 | 15 | — | 0100-giac-1.js |
| quantityName | 4888 | 1 | — | 0100-giac-1.js |
| dimText | 4890 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4902 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4907 | 25 | — | 0100-giac-1.js |
| showPreview | 4940 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4952 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4953 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4954 | 36 | — | 0100-giac-1.js |
| inchHint | 4993 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5004 | 1 | — | 0100-giac-1.js |
| symbolNote | 5007 | 20 | — | 0100-giac-1.js |
| inchNote | 5027 | 11 | — | 0100-giac-1.js |
| cutMessage | 5039 | 6 | — | 0100-giac-1.js |
| commit | 5057 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5069 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5334 | 1 | — | 0100-giac-1.js |
| keptStale | 5335 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5337 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5341 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5348 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5392 | 19 | — | 0100-giac-1.js |
| releaseKept | 5413 | 31 | kept | 0100-giac-1.js |
| keptCut | 5449 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5497 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5520 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5530 | 16 | — | 0100-giac-1.js |
| definitionMade | 5546 | 27 | — | 0100-giac-1.js |
| setInput | 5573 | 8 | — | 0100-giac-1.js |
| hasAns | 5587 | 1 | — | 0110-giac-2.js |
| ansResolved | 5588 | 13 | — | 0110-giac-2.js |
| ansAgain | 5606 | 22 | ansLater | 0110-giac-2.js |
| announce | 5651 | 7 | — | 0110-giac-2.js |
| formBoxes | 5684 | 1 | — | 0110-giac-2.js |
| cfRow | 5686 | 1 | — | 0110-giac-2.js |
| cfCol | 5687 | 1 | — | 0110-giac-2.js |
| cfOp | 5688 | 1 | — | 0110-giac-2.js |
| cfBig | 5689 | 1 | — | 0110-giac-2.js |
| cfT | 5690 | 1 | — | 0110-giac-2.js |
| cfLbl | 5691 | 1 | — | 0110-giac-2.js |
| textWidth | 5791 | 1 | — | 0110-giac-2.js |
| cfTeX | 5793 | 1 | — | 0110-giac-2.js |
| renderTeX | 5794 | 4 | — | 0110-giac-2.js |
| scanBox | 5802 | 11 | — | 0110-giac-2.js |
| boxText | 5814 | 5 | — | 0110-giac-2.js |
| isName | 5819 | 1 | — | 0110-giac-2.js |
| asUnknown | 5822 | 5 | — | 0110-giac-2.js |
| formUnknown | 5830 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5832 | 9 | — | 0110-giac-2.js |
| formVar | 5842 | 5 | — | 0110-giac-2.js |
| formValue | 5847 | 10 | — | 0110-giac-2.js |
| eqNames | 5858 | 4 | — | 0110-giac-2.js |
| countEq | 5862 | 1 | — | 0110-giac-2.js |
| formProblems | 5864 | 36 | — | 0110-giac-2.js |
| formMissing | 5901 | 9 | — | 0110-giac-2.js |
| openForm | 5911 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6032 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6094 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6118 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6168 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6172 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6207 | 7 | — | 0110-giac-2.js |
| showCellPos | 6214 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6219 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6247 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6257 | 1 | — | 0110-giac-2.js |
| buildEquations | 6258 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6292 | 2 | — | 0110-giac-2.js |
| removeEquation | 6294 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6305 | 6 | — | 0110-giac-2.js |
| eqSide | 6312 | 5 | — | 0110-giac-2.js |
| solveExpr | 6317 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6331 | 4 | — | 0110-giac-2.js |
| closeForm | 6335 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6347 | 4 | — | 0110-giac-2.js |
| focusBox | 6354 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6363 | 11 | — | 0110-giac-2.js |
| formEnter | 6377 | 17 | — | 0110-giac-2.js |
| formChanged | 6394 | 63 | — | 0110-giac-2.js |
| revealResult | 6461 | 14 | — | 0110-giac-2.js |
| formInsert | 6476 | 17 | — | 0110-giac-2.js |
| formCalculate | 6493 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6526 | 8 | — | 0110-giac-2.js |
| formRestore | 6534 | 8 | — | 0110-giac-2.js |
| formRemember | 6543 | 19 | — | 0110-giac-2.js |
| keepDraft | 6565 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6570 | 5 | — | 0110-giac-2.js |
| formStep | 6576 | 14 | — | 0110-giac-2.js |
| formClear | 6590 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6601 | 23 | — | 0110-giac-2.js |
| matrixCells | 6625 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6635 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6648 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6665 | 11 | — | 0110-giac-2.js |
| pasteValue | 6678 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6686 | 10 | — | 0110-giac-2.js |
| pastedValues | 6697 | 12 | — | 0110-giac-2.js |
| pasteText | 6711 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6717 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6822 | 27 | — | 0110-giac-2.js |
| parseBlock | 6849 | 17 | — | 0110-giac-2.js |
| formPaste | 6866 | 42 | — | 0110-giac-2.js |
| splitTop | 6910 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6921 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6964 | 8 | — | 0110-giac-2.js |
| hasX | 6978 | 1 | — | 0110-giac-2.js |
| hasVar | 6979 | 1 | — | 0110-giac-2.js |
| r6 | 6980 | 1 | — | 0110-giac-2.js |
| eqVars | 6981 | 4 | — | 0110-giac-2.js |
| formGraphable | 6985 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7005 | 11 | — | 0110-giac-2.js |
| around | 7016 | 1 | — | 0110-giac-2.js |
| pairText | 7017 | 1 | — | 0110-giac-2.js |
| formGraph | 7018 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7102 | 11 | — | 0120-giac-3.js |
| plotSystem | 7114 | 15 | — | 0120-giac-3.js |
| matrixRows | 7140 | 15 | — | 0120-giac-3.js |
| graphRoute | 7155 | 32 | — | 0120-giac-3.js |
| graphOf | 7187 | 23 | — | 0120-giac-3.js |
| graphLabel | 7211 | 2 | — | 0120-giac-3.js |
| plottable | 7218 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7227 | 1 | — | 0120-giac-3.js |
| beforeClose | 7229 | 4 | — | 0120-giac-3.js |
| selectBox | 7235 | 17 | — | 0120-giac-3.js |
| firstPart | 7254 | 5 | — | 0120-giac-3.js |
| referenceParts | 7272 | 1 | — | 0120-giac-3.js |
| referenceText | 7273 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7274 | 1 | — | 0120-giac-3.js |
| lineRefs | 7276 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7277 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7299 | 16 | — | 0120-giac-3.js |
| rowValue | 7320 | 7 | — | 0120-giac-3.js |
| insertText | 7330 | 7 | — | 0120-giac-3.js |
| wrapValue | 7337 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7351 | 7 | — | 0120-giac-3.js |
| roundHowText | 7359 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7365 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7390 | 4 | — | 0120-giac-3.js |
| halfUlp | 7395 | 5 | — | 0120-giac-3.js |
| keptValue | 7407 | 7 | — | 0120-giac-3.js |
| applyUnc | 7416 | 10 | — | 0120-giac-3.js |
| settlePM | 7430 | 1 | — | 0120-giac-3.js |
| settleUnc | 7435 | 21 | — | 0120-giac-3.js |
| pmRight | 7474 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7475 | 1 | — | 0120-giac-3.js |
| lossKind | 7476 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7491 | 1 | — | 0120-giac-3.js |
| lossFound | 7494 | 17 | — | 0120-giac-3.js |
| settleLoss | 7513 | 31 | — | 0120-giac-3.js |
| lossPreview | 7546 | 6 | — | 0120-giac-3.js |
| decParts | 7554 | 6 | — | 0120-giac-3.js |
| sigDigits | 7561 | 1 | — | 0120-giac-3.js |
| roundSig | 7563 | 12 | — | 0120-giac-3.js |
| decAgree | 7576 | 7 | — | 0120-giac-3.js |
| curPrecision | 7584 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7588 | 1 | — | 0120-giac-3.js |
| ansBack | 7604 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7623 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7626 | 1 | — | 0120-giac-3.js |
| bigTried | 7627 | 1 | — | 0120-giac-3.js |
| hpGet | 7628 | 1 | — | 0120-giac-3.js |
| selUnc | 7632 | 5 | — | 0120-giac-3.js |
| lineUsable | 7638 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7640 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7644 | 5 | — | 0120-giac-3.js |
| refApprox | 7650 | 10 | — | 0120-giac-3.js |
| refineRefs | 7664 | 30 | — | 0120-giac-3.js |
| lineAgain | 7699 | 1 | — | 0120-giac-3.js |
| bigExact | 7700 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7742 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7754 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7760 | 4 | — | 0120-giac-3.js |
| insertResult | 7765 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7803 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7812 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7814 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7820 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7821 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7829 | 1 | — | 0120-giac-3.js |
| renderHistory | 7837 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7876 | 4 | — | 0120-giac-3.js |
| drawOlder | 7880 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7895 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7899 | 12 | — | 0120-giac-3.js |
| historyItem | 7912 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7975 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8001 | 16 | — | 0120-giac-3.js |
| oneItems | 8022 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8023 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8024 | 11 | — | 0120-giac-3.js |
| oneLines | 8035 | 14 | — | 0120-giac-3.js |
| edgeFade | 8051 | 6 | — | 0120-giac-3.js |
| fadeSel | 8061 | 1 | — | 0120-giac-3.js |
| fadesIn | 8062 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8075 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8084 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8110 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8161 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8162 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8170 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8204 | 89 | — | 0120-giac-3.js |
| functionOfX | 8296 | 8 | — | 0120-giac-3.js |
| outerParens | 8305 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8324 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8383 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8393 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8403 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8416 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8420 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8432 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8443 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8446 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8466 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8472 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8473 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8480 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8507 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8527 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8640 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8682 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8871 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8936 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8968 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8988 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10100 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10112 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10135 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10138 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10142 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10159 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10160 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10172 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10183 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10245 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10284 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10402 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10444 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10451 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10452 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10465 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10466 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10467 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10473 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10499 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10507 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10573 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10615 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10624 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10633 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10642 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10652 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10666 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10682 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10687 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10699 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10700 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10701 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10703 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10706 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10713 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10725 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10726 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10728 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10737 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10740 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10751 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10752 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10769 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10784 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10785 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10787 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10834 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10852 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10860 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10881 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10882 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10893 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10906 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10940 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10954 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11108 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11117 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11135 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11144 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11165 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11171 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11192 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11198 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11208 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11223 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11255 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11260 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11299 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11318 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11362 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11429 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11437 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11457 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11462 | 14 | — | 0160-examples.js |
| runStarter | 11476 | 6 | nextOpts | 0160-examples.js |
| useExample | 11626 | 5 | — | 0160-examples.js |
| openExamples | 11631 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11665 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11700 | 7 | — | 0170-catalogs.js |
| catName | 11744 | 1 | — | 0170-catalogs.js |
| openCatalog | 11863 | 73 | — | 0170-catalogs.js |
| catalogRow | 11936 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11969 | 11 | — | 0170-catalogs.js |
| useItem | 11980 | 5 | — | 0170-catalogs.js |
| unitText | 12022 | 5 | — | 0170-catalogs.js |
| loadSugData | 12027 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12034 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12062 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12078 | 15 | — | 0170-catalogs.js |
| unitsIn | 12095 | 14 | — | 0170-catalogs.js |
| unitNote | 12109 | 1 | — | 0170-catalogs.js |
| conversionChips | 12111 | 13 | — | 0170-catalogs.js |
| nameChips | 12126 | 40 | — | 0170-catalogs.js |
| unitCategory | 12167 | 4 | — | 0170-catalogs.js |
| showSuggest | 12171 | 11 | — | 0170-catalogs.js |
| applySuggest | 12183 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12204 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12246 | 62 | — | 0170-catalogs.js |
| argContext | 12313 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12331 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12367 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12395 | 1 | — | 0180-plot.js |
| topParts | 12397 | 12 | — | 0180-plot.js |
| topEquals | 12410 | 9 | — | 0180-plot.js |
| lineItems | 12422 | 28 | — | 0180-plot.js |
| equal2dKey | 12454 | 1 | — | 0180-plot.js |
| equal2dFor | 12455 | 9 | — | 0180-plot.js |
| plotItems | 12464 | 7 | — | 0180-plot.js |
| itemDefines | 12474 | 1 | — | 0180-plot.js |
| boxKind | 12488 | 1 | — | 0180-plot.js |
| tRange | 12490 | 1 | — | 0180-plot.js |
| sampleCurve | 12492 | 27 | — | 0180-plot.js |
| marchCells | 12521 | 48 | — | 0180-plot.js |
| gridAxis | 12569 | 1 | — | 0180-plot.js |
| computeImplicit | 12571 | 50 | — | 0180-plot.js |
| implicitWindow | 12622 | 8 | — | 0180-plot.js |
| shownExpr | 12633 | 1 | — | 0180-plot.js |
| setItems | 12634 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12674 | 1 | — | 0190-sliders.js |
| sliderLetters | 12676 | 13 | — | 0190-sliders.js |
| withSliders | 12690 | 4 | — | 0190-sliders.js |
| sliderOf | 12697 | 9 | — | 0190-sliders.js |
| sliderSet | 12706 | 5 | — | 0190-sliders.js |
| sliderNum | 12712 | 5 | — | 0190-sliders.js |
| sliderValues | 12717 | 5 | — | 0190-sliders.js |
| sliderShown | 12722 | 1 | — | 0190-sliders.js |
| sliderBox | 12725 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12851 | 22 | — | 0190-sliders.js |
| sliderGif | 12875 | 39 | — | 0190-sliders.js |
| frameWithBand | 12915 | 12 | — | 0190-sliders.js |
| closedCurve | 12929 | 6 | — | 0190-sliders.js |
| selfCrossings | 12941 | 35 | — | 0190-sliders.js |
| crossesItself | 12976 | 38 | — | 0190-sliders.js |
| overlapShare | 13017 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13053 | 1 | — | 0190-sliders.js |
| curveValue | 13054 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13068 | 23 | — | 0190-sliders.js |
| computeCurves | 13091 | 9 | — | 0190-sliders.js |
| curvesBox | 13101 | 8 | — | 0190-sliders.js |
| drawCurves | 13109 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13129 | 10 | — | 0190-sliders.js |
| openPlot | 13139 | 197 | — | 0190-sliders.js |
| openPlotWith | 13344 | 30 | — | 0190-sliders.js |
| askEngine | 13380 | 4 | — | 0190-sliders.js |
| numValue | 13388 | 4 | — | 0190-sliders.js |
| exactText | 13393 | 4 | — | 0190-sliders.js |
| applyPending | 13398 | 45 | — | 0190-sliders.js |
| compute | 13443 | 92 | — | 0190-sliders.js |
| autoView | 13535 | 50 | — | 0190-sliders.js |
| ctlRoom | 13586 | 4 | — | 0190-sliders.js |
| withoutRoom | 13591 | 5 | — | 0190-sliders.js |
| gifRoom | 13597 | 5 | — | 0190-sliders.js |
| niceStep | 13602 | 6 | — | 0190-sliders.js |
| engineNum | 13609 | 3 | — | 0190-sliders.js |
| fmt | 13613 | 7 | — | 0190-sliders.js |
| gridValues | 13622 | 8 | — | 0190-sliders.js |
| viewOk | 13631 | 4 | — | 0190-sliders.js |
| draw | 13635 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13746 | 27 | — | 0190-sliders.js |
| shortValue | 13775 | 10 | — | 0190-sliders.js |
| zoom | 13785 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13816 | 134 | — | 0190-sliders.js |
| showPoint | 13950 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13976 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14025 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14026 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14031 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14047 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14051 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14052 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14067 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14094 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14104 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14125 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14184 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14193 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14204 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14215 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14226 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14250 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14263 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14284 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14291 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14298 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14317 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14335 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14337 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14350 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14379 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14384 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14405 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14407 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14426 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14449 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14455 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14462 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14481 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14507 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14519 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14532 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14539 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14540 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14542 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14543 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14549 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14566 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14593 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14661 | 56 | — | 0230-area.js |
| syncAreaBox | 14718 | 8 | — | 0230-area.js |
| setAreaOpen | 14728 | 11 | — | 0230-area.js |
| revToggled | 14741 | 11 | — | 0230-area.js |
| revFailed | 14760 | 6 | — | 0230-area.js |
| revLit | 14766 | 1 | — | 0230-area.js |
| revTo3d | 14767 | 25 | — | 0230-area.js |
| revHint | 14794 | 5 | — | 0230-area.js |
| revReady | 14801 | 7 | — | 0230-area.js |
| buildShapes | 14812 | 27 | — | 0230-area.js |
| buildShapes2d | 14839 | 1 | — | 0230-area.js |
| drawShape2d | 14842 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14853 | 19 | — | 0230-area.js |
| areaG | 14872 | 1 | — | 0230-area.js |
| areaTyped | 14876 | 1 | — | 0230-area.js |
| areaPairChanged | 14877 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14944 | 16 | — | 0230-area.js |
| findCrossings | 14962 | 32 | — | 0230-area.js |
| niceNumber | 14996 | 14 | — | 0230-area.js |
| short | 15010 | 1 | — | 0230-area.js |
| numberPart | 15012 | 4 | — | 0230-area.js |
| splitRoots | 15017 | 8 | — | 0230-area.js |
| computeArea | 15028 | 10 | — | 0230-area.js |
| areaKey | 15039 | 4 | — | 0230-area.js |
| showAreaMode | 15043 | 7 | — | 0230-area.js |
| setAreaMode | 15050 | 11 | — | 0230-area.js |
| revealArea | 15062 | 9 | — | 0230-area.js |
| computeAreaOnly | 15072 | 72 | — | 0230-area.js |
| numberPartVec | 15144 | 1 | — | 0230-area.js |
| seriesY | 15147 | 11 | — | 0230-area.js |
| drawArea | 15158 | 88 | — | 0230-area.js |
| fmtK | 15247 | 5 | — | 0230-area.js |
| revState | 15253 | 4 | — | 0230-area.js |
| revUndoable | 15257 | 12 | — | 0230-area.js |
| revRestore | 15269 | 7 | — | 0230-area.js |
| revOpen | 15277 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15296 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15297 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15299 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15304 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15314 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15317 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15330 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15364 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15371 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15379 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15399 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15409 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15413 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15468 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15470 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15608 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15635 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15715 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15859 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15891 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15904 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15920 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15921 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15923 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15935 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15948 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15955 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15959 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15970 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16176 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16193 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16359 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16377 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16380 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16404 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16424 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16431 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16456 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16469 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16535 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16649 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16684 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16697 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16727 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16749 | 1 | — | 0260-volume.js |
| shapeTo3d | 16751 | 7 | — | 0260-volume.js |
| buildVolume3d | 16758 | 143 | — | 0260-volume.js |
| volumeAuto | 16903 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16915 | 6 | — | 0260-volume.js |
| drawSphere | 16923 | 25 | — | 0260-volume.js |
| clearVolume | 16949 | 8 | — | 0260-volume.js |
| setVolumeShade | 16959 | 15 | — | 0260-volume.js |
| solidNow | 16982 | 7 | — | 0260-volume.js |
| showSolidValues | 16989 | 17 | — | 0260-volume.js |
| solidRefresh | 17007 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17012 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17019 | 30 | — | 0260-volume.js |
| volumeSetup | 17050 | 10 | — | 0260-volume.js |
| realRegion | 17070 | 9 | — | 0260-volume.js |
| findRealRegion | 17079 | 58 | — | 0260-volume.js |
| signChanges | 17138 | 9 | — | 0260-volume.js |
| polar | 17147 | 1 | — | 0260-volume.js |
| regionExpr | 17150 | 6 | — | 0260-volume.js |
| regionNumeric | 17158 | 10 | — | 0260-volume.js |
| regionDigits | 17169 | 1 | — | 0260-volume.js |
| regionExact | 17175 | 1 | — | 0260-volume.js |
| regionIntegral | 17178 | 9 | — | 0260-volume.js |
| aboutValue | 17188 | 1 | — | 0260-volume.js |
| computeVolume | 17191 | 32 | — | 0260-volume.js |
| encOffer | 17226 | 9 | — | 0260-volume.js |
| computeSurface | 17237 | 64 | — | 0260-volume.js |
| encD | 17324 | 1 | — | 0260-volume.js |
| encGrid | 17326 | 5 | — | 0260-volume.js |
| encParts | 17332 | 22 | — | 0260-volume.js |
| encEdge | 17356 | 14 | — | 0260-volume.js |
| nearSimples | 17371 | 12 | — | 0260-volume.js |
| nearSimple | 17383 | 1 | — | 0260-volume.js |
| shiftSq | 17385 | 1 | — | 0260-volume.js |
| encValues | 17387 | 1 | — | 0260-volume.js |
| encRound | 17389 | 39 | — | 0260-volume.js |
| encRect | 17430 | 33 | — | 0260-volume.js |
| encSum | 17465 | 28 | — | 0260-volume.js |
| encNumeric | 17495 | 6 | — | 0260-volume.js |
| encText | 17502 | 12 | — | 0260-volume.js |
| encExpr | 17516 | 13 | — | 0260-volume.js |
| encIntegral | 17531 | 20 | — | 0260-volume.js |
| encRegion | 17554 | 34 | — | 0260-volume.js |
| computeEnclosed | 17589 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17679 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17680 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17694 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17711 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17713 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17812 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17884 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17901 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17901 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17903 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17910 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17925 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17933 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17939 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17973 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17983 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17995 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18079 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18085 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18103 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18176 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18178 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18187 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18212 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18243 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18309 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18329 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18342 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18353 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18354 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18360 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18410 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18411 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18417 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18441 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18450 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18481 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18488 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18491 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18498 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18516 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18520 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18543 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18550 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18555 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18556 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18736 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18749 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18799 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18807 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18823 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18857 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18875 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18876 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18883 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18889 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18901 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18906 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18921 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18940 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18961 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19011 | 10 | — | 0290-3d-plot-1.js |
| labText | 19022 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19025 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19026 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19037 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19052 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19057 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19076 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19091 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19120 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19122 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19124 | 1 | — | 0290-3d-plot-1.js |
| digits | 19126 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19136 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19140 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19147 | 29 | — | 0290-3d-plot-1.js |
| digText | 19177 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19186 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19188 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19190 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19194 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19206 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19286 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19295 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19311 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19318 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19487 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19514 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19543 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19564 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19576 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19589 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19602 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19662 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19665 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19694 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19772 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19803 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19845 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19891 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19898 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19904 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19913 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19918 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19924 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19925 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19926 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19930 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19931 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19932 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19940 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19992 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20016 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20073 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20103 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20134 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20158 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20165 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20220 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20227 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20438 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20457 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20500 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20503 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20504 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20506 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20510 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20516 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20631 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20679 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20699 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20834 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20847 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20904 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21025 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21190 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21233 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21433 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21454 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21456 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21467 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21486 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21517 | 1 | — | 0310-3d-plot-3.js |
| pp | 21519 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21522 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21529 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21539 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21546 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21584 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21624 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21632 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21639 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21669 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21671 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21678 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21695 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21709 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21784 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21899 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21969 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21998 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22051 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22076 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22135 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22147 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22399 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22403 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23186 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23199 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23220 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23251 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23471 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23472 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23474 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23483 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23484 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23486 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23489 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23490 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23496 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23507 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23508 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23521 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23554 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23566 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23586 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23609 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23633 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23654 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23669 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23689 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23714 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23724 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23747 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23776 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24300 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24306 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24308 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24327 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24385 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24389 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24395 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24403 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24415 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24617 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24620 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24623 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24624 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24625 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24651 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24658 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24670 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24679 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24699 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24722 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24728 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24732 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24751 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24789 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24833 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24867 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24869 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24870 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24876 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24878 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24890 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24903 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24915 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24926 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24945 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24958 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24980 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24987 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24999 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25004 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25049 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25077 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25092 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25129 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25197 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25408 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25433 | 14 | — | 0380-user-definitions.js |
| noteNames | 25448 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25464 | 26 | — | 0380-user-definitions.js |
| renameDef | 25494 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25503 | 1 | — | 0380-user-definitions.js |
| openDefs | 25504 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25651 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25659 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25678 | 9 | — | 0390-exchange-rates.js |
| openRates | 25687 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25721 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25731 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25732 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25741 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25752 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25762 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25806 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25826 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25837 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25850 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25863 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25864 | 28 | — | 0400-history-search-selection.js |
| selKey | 25897 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25898 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25922 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25947 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25955 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25983 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25991 | 12 | — | 0400-history-search-selection.js |
| selMore | 26003 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26076 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26081 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26093 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26094 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26110 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26119 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26144 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26169 | 12 | — | 0410-memory-keys.js |
| showMemory | 26181 | 6 | — | 0410-memory-keys.js |
| memOp | 26193 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26210 | 3 | — | 0410-memory-keys.js |
| memAdd | 26213 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26263 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26280 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26290 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26296 | 5 | — | 0420-what-is-new.js |
| closeNews | 26303 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26304 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26349 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26372 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26373 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26376 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26387 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26389 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26418 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26428 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26433 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26442 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26492 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26494 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26510 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26519 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26528 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26546 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26568 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26586 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26595 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26612 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26615 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26621 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26630 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26640 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26651 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26674 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26695 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26696 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26710 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26716 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26722 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26737 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26841 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26848 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26876 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26882 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26891 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26898 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26907 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26912 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26917 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26918 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26919 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26928 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26933 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26944 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26951 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26975 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26978 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26995 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27026 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27033 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27036 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27039 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27043 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27054 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27073 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27288 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27306 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27308 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27316 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27319 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27328 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27335 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27342 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27370 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27371 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27375 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27387 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27401 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27463 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27496 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27585 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27598 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27631 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27694 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27696 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27732 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27739 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27744 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27744 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27745 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27747 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27749 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27750 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27753 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27757 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27757 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27759 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27760 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27763 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27765 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27778 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27784 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27787 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27788 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27792 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27853 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27863 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27873 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27976 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28051 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28101 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28174 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28214 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28219 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28225 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28283 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28292 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28313 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28314 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28316 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28319 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28320 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28366 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28381 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28385 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28391 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28397 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28443 | 1 | — | 0450-conversion.js |
| fuelFrom | 28444 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28447 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28466 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28468 | 5 | — | 0460-statistics-1.js |
| statNum | 28474 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28489 | 5 | — | 0460-statistics-1.js |
| statVal | 28498 | 4 | — | 0460-statistics-1.js |
| statPlain | 28510 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28521 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28533 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28545 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28558 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28565 | 4 | — | 0460-statistics-1.js |
| statMedian | 28575 | 1 | — | 0460-statistics-1.js |
| statSum | 28579 | 5 | — | 0460-statistics-1.js |
| statOne | 28585 | 17 | — | 0460-statistics-1.js |
| allSame | 28605 | 1 | — | 0460-statistics-1.js |
| statLine | 28608 | 17 | — | 0460-statistics-1.js |
| statR2 | 28627 | 10 | — | 0460-statistics-1.js |
| statModels | 28638 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28757 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28767 | 14 | — | 0460-statistics-1.js |
| slipKey | 28809 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28811 | 155 | — | 0460-statistics-1.js |
| importDecode | 28981 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28998 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29019 | 7 | — | 0460-statistics-1.js |
| importParse | 29027 | 33 | — | 0460-statistics-1.js |
| importFailText | 29060 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29071 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29086 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29161 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29185 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29191 | 2 | — | 0460-statistics-1.js |
| noteWord | 29194 | 1 | — | 0460-statistics-1.js |
| noteUses | 29196 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29210 | 662 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29877 | 9 | — | 0460-statistics-1.js |
| DISTS | 29887 | 7 | — | 0460-statistics-1.js |
| distCheck | 29896 | 7 | — | 0460-statistics-1.js |
| distPdf | 29904 | 14 | — | 0460-statistics-1.js |
| distMoments | 29939 | 7 | — | 0470-statistics-2.js |
| distRange | 29946 | 8 | — | 0470-statistics-2.js |
| distExpr | 29960 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29977 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30020 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30048 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30064 | 8 | — | 0470-statistics-2.js |
| tickNum | 30072 | 1 | — | 0470-statistics-2.js |
| binStep | 30076 | 10 | — | 0470-statistics-2.js |
| statPoly | 30087 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30108 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30110 | 1 | — | 0470-statistics-2.js |
| statsNow | 30116 | 1 | — | 0470-statistics-2.js |
| statsWith | 30123 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30135 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30158 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30172 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30909 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31274 | 1 | — | 0480-tools-1.js |
| toolMatches | 31275 | 6 | — | 0480-tools-1.js |
| toolTexts | 31286 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31299 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31308 | 4 | — | 0480-tools-1.js |
| toolMoment | 31317 | 1 | — | 0480-tools-1.js |
| toolCopy | 31318 | 1 | — | 0480-tools-1.js |
| toolKeep | 31319 | 1 | — | 0480-tools-1.js |
| toolMemo | 31321 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31322 | 1 | — | 0480-tools-1.js |
| itApi | 31323 | 8 | — | 0480-tools-1.js |
| loadCAD | 31332 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31338 | 4 | — | 0480-tools-1.js |
| cadApi | 31342 | 12 | — | 0480-tools-1.js |
| openCAD | 31354 | 4 | — | 0480-tools-1.js |
| pickCad | 31360 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31385 | 8 | — | 0480-tools-1.js |
| cadArrived | 31393 | 26 | — | 0480-tools-1.js |
| loadAR | 31420 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31423 | 4 | — | 0480-tools-1.js |
| arApi | 31429 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31436 | 3 | — | 0480-tools-1.js |
| loadTech | 31442 | 4 | — | 0480-tools-1.js |
| jsonOf | 31446 | 1 | — | 0480-tools-1.js |
| techApi | 31447 | 23 | — | 0480-tools-1.js |
| openTech | 31470 | 3 | — | 0480-tools-1.js |
| addToolLine | 31475 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31488 | 1 | — | 0480-tools-1.js |
| itKindOf | 31493 | 15 | — | 0480-tools-1.js |
| itWork | 31508 | 4 | — | 0480-tools-1.js |
| itPreview | 31513 | 8 | — | 0480-tools-1.js |
| itCommit | 31522 | 8 | — | 0480-tools-1.js |
| updateItBand | 31533 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31549 | 3 | — | 0480-tools-1.js |
| useTool | 31552 | 11 | — | 0480-tools-1.js |
| toolRow | 31563 | 5 | — | 0480-tools-1.js |
| openTools | 31568 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31611 | 2 | — | 0480-tools-1.js |
| PV | 31614 | 23 | — | 0480-tools-1.js |
| PHYS | 31639 | 144 | — | 0480-tools-1.js |
| sigDigits | 31784 | 8 | — | 0480-tools-1.js |
| sigRound | 31794 | 13 | — | 0480-tools-1.js |
| unitShow | 31808 | 1 | — | 0480-tools-1.js |
| supNum | 31809 | 1 | — | 0480-tools-1.js |
| unitDim | 31812 | 8 | — | 0480-tools-1.js |
| physValue | 31822 | 11 | — | 0480-tools-1.js |
| physParse | 31834 | 6 | — | 0480-tools-1.js |
| physSolve | 31841 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31881 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32080 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32081 | 1 | — | 0480-tools-1.js |
| prRng | 32084 | 5 | — | 0480-tools-1.js |
| prGcd | 32089 | 1 | — | 0480-tools-1.js |
| prQ | 32090 | 1 | — | 0480-tools-1.js |
| prQtext | 32091 | 1 | — | 0480-tools-1.js |
| prPoly | 32094 | 9 | — | 0480-tools-1.js |
| prMake | 32104 | 75 | — | 0480-tools-1.js |
| prSteps | 32180 | 1 | — | 0480-tools-1.js |
| prAsk | 32181 | 6 | — | 0480-tools-1.js |
| prAnswer | 32188 | 8 | — | 0480-tools-1.js |
| prParts | 32197 | 7 | — | 0480-tools-1.js |
| prJudge | 32205 | 23 | — | 0480-tools-1.js |
| prHint | 32229 | 11 | — | 0480-tools-1.js |
| prRedo | 32240 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32241 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32242 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32246 | 2 | — | 0480-tools-1.js |
| prIsIT | 32248 | 1 | — | 0480-tools-1.js |
| prSub | 32249 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32250 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32251 | 76 | — | 0480-tools-1.js |
| prAskIT | 32327 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32353 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32365 | 18 | — | 0480-tools-1.js |
| prHintIT | 32384 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32412 | 32 | — | 0480-tools-1.js |
| itGoName | 32560 | 6 | — | 0490-tools-2.js |
| itGo | 32566 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32571 | 23 | — | 0490-tools-2.js |
| openITIndex | 32594 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32608 | 13 | — | 0490-tools-2.js |
| prPrint | 32621 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32631 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32741 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32825 | 1 | — | 0490-tools-2.js |
| cardOf | 32834 | 1 | — | 0490-tools-2.js |
| levelName | 32835 | 1 | — | 0490-tools-2.js |
| openLearn | 32836 | 30 | — | 0490-tools-2.js |
| cardGraph | 32867 | 34 | — | 0490-tools-2.js |
| cardExample | 32904 | 18 | — | 0490-tools-2.js |
| cardSection | 32922 | 1 | — | 0490-tools-2.js |
| symLearned | 32939 | 1 | — | 0490-tools-2.js |
| symDictInto | 32940 | 26 | — | 0490-tools-2.js |
| symExample | 32968 | 5 | — | 0490-tools-2.js |
| symSlider | 32974 | 25 | — | 0490-tools-2.js |
| openSymCard | 33000 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33027 | 33 | — | 0490-tools-2.js |
| openCard | 33061 | 34 | — | 0490-tools-2.js |
| autoArgs | 33096 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33106 | 27 | — | 0490-tools-2.js |
| keyWhere | 33137 | 8 | — | 0490-tools-2.js |
| howShown | 33145 | 1 | — | 0490-tools-2.js |
| howGo | 33146 | 1 | — | 0490-tools-2.js |
| howRow | 33147 | 9 | — | 0490-tools-2.js |
| cardForLine | 33157 | 24 | — | 0490-tools-2.js |
| cardKeys | 33182 | 1 | — | 0490-tools-2.js |
| cardHow | 33187 | 7 | — | 0490-tools-2.js |
| lsE | 33195 | 1 | — | 0490-tools-2.js |
| lsS | 33196 | 1 | — | 0490-tools-2.js |
| lessonFill | 33207 | 10 | — | 0490-tools-2.js |
| prHow | 33218 | 1 | — | 0490-tools-2.js |
| unitSheet | 33221 | 10 | — | 0490-tools-2.js |
| newestLine | 33234 | 1 | — | 0490-tools-2.js |
| openToolId | 33235 | 1 | — | 0490-tools-2.js |
| open3dTry | 33236 | 7 | — | 0490-tools-2.js |
| needLine | 33243 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33244 | 36 | — | 0490-tools-2.js |
| openAppCard | 33280 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33299 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33304 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33312 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33324 | 8 | — | 0500-lists.js |
| openLists | 33332 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33342 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33401 | 2 | — | 0510-result-actions.js |
| copyActs | 33403 | 1 | — | 0510-result-actions.js |
| valueSheet | 33404 | 6 | — | 0510-result-actions.js |
| resultSheet | 33412 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33426 | 7 | — | 0510-result-actions.js |
| keepResult | 33438 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33605 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33807 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33843 | 10 | — | 0520-settings.js |
| fitBar | 33859 | 8 | — | 0520-settings.js |
| fitEntry | 33877 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33893 | 10 | — | 0520-settings.js |
| precisionSheet | 33904 | 14 | — | 0520-settings.js |
| cycle | 33918 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33944 | 5 | — | 0530-about.js |
| shareApp | 33950 | 6 | — | 0530-about.js |
| sendFeedback | 33958 | 9 | — | 0530-about.js |
| openAbout | 33967 | 51 | — | 0530-about.js |
| loadLicenses | 34019 | 10 | — | 0530-about.js |
| openLicenses | 34029 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34059 | 1 | — | 0540-pro.js |
| proPrompt | 34065 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34102 | 5 | — | 0540-pro.js |
| openTerms | 34110 | 1 | — | 0540-pro.js |
| cautionLine | 34116 | 4 | — | 0540-pro.js |
| joinSentences | 34121 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34126 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34138 | 1 | — | 0540-pro.js |
| PRO_LINE | 34140 | 24 | — | 0540-pro.js |
| PRO_INFO | 34165 | 32 | — | 0540-pro.js |
| proFeatures | 34201 | 7 | — | 0540-pro.js |
| proIco | 34231 | 6 | — | 0540-pro.js |
| freeFeatures | 34238 | 6 | — | 0540-pro.js |
| openPro | 34244 | 7 | — | 0540-pro.js |
| proStrip | 34255 | 18 | — | 0540-pro.js |
| fillPro | 34273 | 78 | — | 0540-pro.js |
| buyPro | 34351 | 4 | — | 0540-pro.js |
| restorePro | 34355 | 5 | — | 0540-pro.js |
| proChanged | 34361 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34377 | 30 | — | 0550-export.js |
| plainNumber | 34412 | 4 | — | 0550-export.js |
| clearHistImport | 34424 | 4 | histImport | 0550-export.js |
| importHistory | 34428 | 6 | histImport | 0550-export.js |
| csvContext | 34449 | 6 | — | 0550-export.js |
| readContext | 34455 | 13 | — | 0550-export.js |
| mapSnapshot | 34468 | 1 | — | 0550-export.js |
| fitFormOk | 34473 | 1 | — | 0550-export.js |
| histArith | 34479 | 28 | — | 0550-export.js |
| histValueOk | 34507 | 1 | — | 0550-export.js |
| histDec | 34515 | 1 | — | 0550-export.js |
| histKindCell | 34523 | 1 | — | 0550-export.js |
| histValueCell | 34530 | 1 | — | 0550-export.js |
| histSolFits | 34533 | 9 | — | 0550-export.js |
| histValueFits | 34545 | 21 | — | 0550-export.js |
| histToolFromFile | 34570 | 15 | — | 0550-export.js |
| histKeyExpr | 34586 | 1 | — | 0550-export.js |
| histFromComma | 34588 | 7 | — | 0550-export.js |
| histFromFile | 34599 | 6 | — | 0550-export.js |
| histExprFromFile | 34608 | 4 | — | 0550-export.js |
| histMinute | 34614 | 1 | — | 0550-export.js |
| histFileSame | 34627 | 23 | — | 0550-export.js |
| histAnswerKey | 34653 | 6 | — | 0550-export.js |
| histSameLine | 34662 | 2 | — | 0550-export.js |
| renumberRead | 34668 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34683 | 6 | — | 0550-export.js |
| parseHistoryFile | 34690 | 91 | — | 0550-export.js |
| histCsvKey | 34806 | 1 | — | 0550-export.js |
| readHistoryFile | 34815 | 85 | histPinned | 0550-export.js |
| historyFileText | 34904 | 1 | — | 0550-export.js |
| exportHistory | 34907 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34938 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34943 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34951 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34961 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34967 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34976 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34994 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35024 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35047 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35054 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35089 | 7 | — | 0570-back-pause.js |
| resetKeys | 35100 | 5 | — | 0570-back-pause.js |
| resetSheet | 35105 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35130 | 12 | — | 0570-back-pause.js |
| undoReady | 35144 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35148 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35150 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35153 | 7 | — | 0570-back-pause.js |
| resetAll | 35160 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35190 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35196 | 10 | — | 0570-back-pause.js |
| resetUndo | 35206 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35266 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35275 | 4 | — | 0570-back-pause.js |
| plainObj | 35279 | 1 | — | 0570-back-pause.js |
| keptInner | 35281 | 1 | — | 0570-back-pause.js |
| nameOk | 35283 | 1 | — | 0570-back-pause.js |
| textOk | 35284 | 1 | — | 0570-back-pause.js |
| defVarOk | 35285 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35286 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35289 | 2 | — | 0570-back-pause.js |
| backupValue | 35292 | 53 | — | 0570-back-pause.js |
| backupCheck | 35348 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35397 | 4 | — | 0570-back-pause.js |
| utf8Size | 35422 | 10 | — | 0570-back-pause.js |
| megabytes | 35432 | 1 | — | 0570-back-pause.js |
| groupedInt | 35433 | 1 | — | 0570-back-pause.js |
| backupOver | 35435 | 35 | — | 0570-back-pause.js |
| backupData | 35471 | 23 | — | 0570-back-pause.js |
| backupExport | 35494 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35531 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35545 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35563 | 13 | — | 0570-back-pause.js |
| backupArrived | 35577 | 7 | — | 0570-back-pause.js |
| backupSheet | 35585 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35615 | 12 | — | 0570-back-pause.js |
| backupApply | 35627 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35675 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35676 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35709 | 3 | — | 0580-boot.js |
| activeSkin | 35712 | 1 | — | 0580-boot.js |
| skinFace | 35714 | 6 | — | 0580-boot.js |
| openSettingAt | 35721 | 8 | — | 0580-boot.js |
| openThemes | 35730 | 5 | — | 0580-boot.js |
| closeSkinTip | 35740 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35741 | 21 | skinTip | 0580-boot.js |
| tellBars | 35765 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35775 | 7 | — | 0580-boot.js |
| addKeyHint | 35783 | 4 | — | 0580-boot.js |
| syncKeyHints | 35787 | 6 | — | 0580-boot.js |
| fitKeyHints | 35795 | 13 | — | 0580-boot.js |
| applyTheme | 35809 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35840 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35864 | 20 | — | 0580-boot.js |
| chooseLanguage | 35887 | 5 | — | 0580-boot.js |
| langAutoLabel | 35893 | 5 | — | 0580-boot.js |
| langAutoNote | 35898 | 1 | — | 0580-boot.js |
| setLanguage | 35899 | 25 | — | 0580-boot.js |
| boot | 35948 | 28 | — | 0580-boot.js |
| startupMark | 35981 | 8 | — | 0580-boot.js |
| startEngine | 35989 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
