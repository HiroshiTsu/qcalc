# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,666、ページの関数の一番上の関数 1,599、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22844 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30652 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29681 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24230 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22588 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5182 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27539 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25658 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34161 | 205 | settings | 0520-settings.js |
| openPlot | 13476 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16394 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24875 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21674 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32410 | 193 | tools | 0480-tools-1.js |
| openWhole | 8911 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18988 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31390 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20667 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19754 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16617 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21466 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29281 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11243 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25967 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32164 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17182 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16139 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15893 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14178 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21140 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11405 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1645 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2636 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27773 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1519 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10666 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1652 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2142 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2377 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26140 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8045 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2601 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26268 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29554 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1649 | 46 | 2 | keepLine, releaseKept |
| histSel | 1627 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1654 | 7 | 2 | liveCell, liveCellOff |
| page | 1936 | 7 | 2 | setPage, settingsChanged |
| sugData | 12319 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36294 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1627 | 4 | 2 | closeNews, showNews |
| memory | 1629 | 4 | 2 | memAdd, memOp |
| fromBand | 1655 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 534 | 3 | 2 | ansAgain, ansBack |
| committing | 5159 | 3 | 2 | commit, commitWork |
| stopping | 5159 | 3 | 2 | commit, commitWork |
| skinTip | 36359 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1627 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1654 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1725 | 2 | 2 | autoFold, foldKeys |
| refitT | 709 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 790 | 1 | 2 | openSettings, saveSettings |
| livePending | 1653 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5159 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11778 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12319 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34981 | 1 | 2 | clearHistImport, importHistory |
| S | 758 | 79 | 1 | openSettings |
| NF | 829 | 45 | 1 | applyNumFmt |
| commaMode | 829 | 35 | 1 | applyNumFmt |
| engineReady | 3199 | 11 | 1 | startEngine |
| ansNos | 1536 | 8 | 1 | setAnsNos |
| PRO | 1086 | 6 | 1 | proChanged |
| keysFolded | 2186 | 6 | 1 | foldKeys |
| dualKeys | 2142 | 5 | 1 | applyDualKeys |
| histTouching | 1668 | 4 | 1 | histTouchEnd |
| rpnKeys | 2095 | 4 | 1 | buildKeypad |
| digitsSeen | 26983 | 4 | 1 | digitsMark |
| histReveal | 1658 | 3 | 1 | revealHistLine |
| pinch | 1785 | 3 | 1 | bindPinch |
| engineName | 34494 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 544 | 2 | 1 | setAnsFromPage |
| liveRes | 1653 | 2 | 1 | showPreview |
| progEl | 2314 | 2 | 1 | progBand |
| previewTimer | 3199 | 2 | 1 | exprChanged |
| busyTimer | 5159 | 2 | 1 | commitWork |
| flashTimer | 5453 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 709 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 550 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 687 | 1 | — | 0040-settings.js |
| clampText | 688 | 1 | — | 0040-settings.js |
| textFactor | 689 | 1 | — | 0040-settings.js |
| textScale | 690 | 1 | — | 0040-settings.js |
| histScale | 691 | 1 | — | 0040-settings.js |
| wrapMode | 699 | 1 | — | 0040-settings.js |
| wrapChars | 700 | 1 | — | 0040-settings.js |
| applyWrap | 701 | 5 | — | 0040-settings.js |
| applyTextSize | 710 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 726 | 5 | refitT | 0040-settings.js |
| setTextFactor | 733 | 8 | — | 0040-settings.js |
| saveSettings | 791 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 811 | 4 | — | 0050-number-format.js |
| localeFormat | 818 | 11 | — | 0050-number-format.js |
| groupLike | 836 | 14 | — | 0050-number-format.js |
| applyNumFmt | 851 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 881 | 13 | — | 0050-number-format.js |
| isDigit | 894 | 1 | — | 0050-number-format.js |
| ungroupDots | 900 | 4 | — | 0050-number-format.js |
| toInternal | 904 | 10 | — | 0050-number-format.js |
| toDisplay | 915 | 8 | — | 0050-number-format.js |
| mathSource | 939 | 13 | — | 0050-number-format.js |
| commaMath | 953 | 17 | — | 0050-number-format.js |
| decSign | 971 | 1 | — | 0050-number-format.js |
| digitSpaces | 983 | 22 | — | 0050-number-format.js |
| groupedRun | 1008 | 11 | — | 0050-number-format.js |
| inverseProblem | 1022 | 7 | — | 0050-number-format.js |
| treeProblem | 1031 | 10 | — | 0050-number-format.js |
| formatProblem | 1041 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1087 | 8 | — | 0060-pro.js |
| proOffered | 1095 | 1 | — | 0060-pro.js |
| hasPro | 1096 | 1 | — | 0060-pro.js |
| proGate | 1167 | 6 | — | 0060-pro.js |
| maxPrecision | 1173 | 1 | — | 0060-pro.js |
| try3dLeft | 1183 | 4 | — | 0060-pro.js |
| can3d | 1187 | 1 | — | 0060-pro.js |
| may3d | 1189 | 1 | — | 0060-pro.js |
| open3dOk | 1191 | 6 | — | 0060-pro.js |
| startTry3d | 1197 | 6 | — | 0060-pro.js |
| endTry3d | 1204 | 7 | — | 0060-pro.js |
| showTry3d | 1211 | 1 | — | 0060-pro.js |
| trycadLeft | 1216 | 1 | — | 0060-pro.js |
| trycadMark | 1220 | 1 | — | 0060-pro.js |
| trycadWasOn | 1221 | 1 | — | 0060-pro.js |
| cadOk | 1222 | 12 | — | 0060-pro.js |
| endTrycad | 1234 | 6 | — | 0060-pro.js |
| left3d | 1242 | 6 | — | 0060-pro.js |
| reviewApi | 1272 | 4 | — | 0060-pro.js |
| reviewRec | 1276 | 1 | — | 0060-pro.js |
| installTime | 1284 | 6 | — | 0060-pro.js |
| reviewWhy | 1291 | 22 | — | 0060-pro.js |
| reviewMoment | 1314 | 6 | — | 0060-pro.js |
| askReview | 1320 | 6 | — | 0060-pro.js |
| reviewNote | 1326 | 1 | — | 0060-pro.js |
| noteUse | 1332 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1337 | 9 | — | 0060-pro.js |
| reviewDone | 1347 | 7 | — | 0060-pro.js |
| decimalsOnly | 1361 | 1 | — | 0060-pro.js |
| optsFor | 1362 | 4 | — | 0060-pro.js |
| addNotes | 1369 | 4 | — | 0060-pro.js |
| exactBeside | 1376 | 4 | — | 0060-pro.js |
| plainerForms | 1380 | 16 | — | 0060-pro.js |
| engineOpts | 1396 | 7 | — | 0060-pro.js |
| timeLimit | 1426 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1444 | 14 | — | 0070-history.js |
| histLineCheck | 1484 | 16 | — | 0070-history.js |
| validAnsNo | 1500 | 1 | — | 0070-history.js |
| histNoOf | 1518 | 1 | — | 0070-history.js |
| numberLines | 1521 | 6 | histNo | 0070-history.js |
| ansSkip | 1535 | 1 | — | 0070-history.js |
| setAnsNos | 1544 | 4 | ansNos | 0070-history.js |
| ansOf | 1550 | 13 | — | 0070-history.js |
| ansFollowHistory | 1565 | 12 | — | 0070-history.js |
| ansNowIndex | 1578 | 6 | — | 0070-history.js |
| toAsk | 1599 | 1 | — | 0070-history.js |
| askUses | 1600 | 16 | — | 0070-history.js |
| saveHistoryNow | 1617 | 1 | — | 0070-history.js |
| trimHistory | 1620 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1679 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1685 | 1 | — | 0080-elements-1.js |
| histUser | 1686 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1687 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1713 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1728 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1739 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1761 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1767 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1786 | 1 | — | 0080-elements-1.js |
| pinchApply | 1789 | 9 | — | 0080-elements-1.js |
| freezeLong | 1802 | 9 | — | 0080-elements-1.js |
| thawLong | 1811 | 1 | — | 0080-elements-1.js |
| bindPinch | 1812 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1922 | 1 | — | 0080-elements-1.js |
| makeKey | 1961 | 44 | — | 0080-elements-1.js |
| bindPress | 2008 | 26 | — | 0080-elements-1.js |
| openVarPop | 2037 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2051 | 1 | — | 0080-elements-1.js |
| symPage | 2055 | 23 | — | 0080-elements-1.js |
| symFields | 2079 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2096 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2144 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2167 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2168 | 12 | — | 0080-elements-1.js |
| foldKeys | 2187 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2203 | 35 | — | 0080-elements-1.js |
| setPage | 2238 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2251 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2264 | 9 | — | 0080-elements-1.js |
| progOn | 2284 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2285 | 4 | — | 0080-elements-1.js |
| progType | 2290 | 7 | — | 0080-elements-1.js |
| progInt | 2298 | 5 | — | 0080-elements-1.js |
| progParts | 2303 | 11 | — | 0080-elements-1.js |
| progBand | 2315 | 10 | progEl | 0080-elements-1.js |
| progSave | 2325 | 1 | — | 0080-elements-1.js |
| rpnClean | 2341 | 9 | — | 0080-elements-1.js |
| rpnItem | 2351 | 8 | — | 0080-elements-1.js |
| rpnLine | 2360 | 1 | — | 0080-elements-1.js |
| rpnFill | 2362 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2369 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2376 | 1 | — | 0080-elements-1.js |
| rpnSave | 2378 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2379 | 1 | — | 0080-elements-1.js |
| rpnKey | 2383 | 7 | — | 0080-elements-1.js |
| rpnArg | 2393 | 14 | — | 0080-elements-1.js |
| rpnWork | 2410 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2420 | 1 | — | 0080-elements-1.js |
| rpnTake | 2421 | 15 | — | 0080-elements-1.js |
| rpnOp | 2436 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2461 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2472 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2483 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2489 | 7 | — | 0080-elements-1.js |
| rpnShown | 2500 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2513 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2544 | 6 | — | 0080-elements-1.js |
| progRefresh | 2551 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2556 | 37 | — | 0080-elements-1.js |
| offerUndo | 2602 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2607 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2625 | 8 | — | 0080-elements-1.js |
| tgt | 2637 | 1 | — | 0080-elements-1.js |
| targetChanged | 2638 | 1 | — | 0080-elements-1.js |
| boxSelected | 2640 | 1 | — | 0080-elements-1.js |
| insert | 2641 | 32 | — | 0080-elements-1.js |
| naturalKey | 2678 | 17 | — | 0080-elements-1.js |
| naturalMove | 2697 | 11 | — | 0080-elements-1.js |
| mlOn | 2715 | 1 | — | 0080-elements-1.js |
| mlSetup | 2726 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2755 | 1 | — | 0080-elements-1.js |
| mlFromField | 2758 | 12 | — | 0080-elements-1.js |
| mlChanged | 2771 | 12 | — | 0080-elements-1.js |
| mlWords | 2784 | 5 | — | 0080-elements-1.js |
| mlTeX | 2794 | 15 | — | 0080-elements-1.js |
| mlInsert | 2810 | 11 | — | 0080-elements-1.js |
| mlAction | 2822 | 9 | — | 0080-elements-1.js |
| action | 2831 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2921 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3039 | 14 | — | 0080-elements-1.js |
| autosize | 3053 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3075 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3082 | 15 | — | 0080-elements-1.js |
| revealX | 3097 | 15 | — | 0080-elements-1.js |
| focusExpr | 3112 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3130 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3163 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3179 | 10 | — | 0090-elements-2.js |
| normalizeField | 3189 | 7 | — | 0090-elements-2.js |
| noteField | 3206 | 9 | — | 0090-elements-2.js |
| stepField | 3215 | 13 | — | 0090-elements-2.js |
| syncTyping | 3230 | 1 | — | 0090-elements-2.js |
| exprChanged | 3231 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3252 | 1 | — | 0090-elements-2.js |
| updateMathView | 3256 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3286 | 8 | — | 0090-elements-2.js |
| mathMarks | 3297 | 9 | — | 0090-elements-2.js |
| naturalSource | 3309 | 8 | — | 0090-elements-2.js |
| revealAt | 3317 | 10 | — | 0090-elements-2.js |
| revealIn | 3328 | 5 | — | 0090-elements-2.js |
| inputNotes | 3368 | 82 | — | 0090-elements-2.js |
| withNotes | 3451 | 10 | — | 0090-elements-2.js |
| previewFor | 3463 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3490 | 9 | — | 0090-elements-2.js |
| previewRefs | 3502 | 9 | — | 0090-elements-2.js |
| runPreview | 3511 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3547 | 16 | — | 0090-elements-2.js |
| shownText | 3564 | 6 | — | 0090-elements-2.js |
| displayResult | 3570 | 6 | — | 0090-elements-2.js |
| copyResultText | 3578 | 5 | — | 0090-elements-2.js |
| latexOf | 3586 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3620 | 20 | — | 0090-elements-2.js |
| ungroupText | 3642 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3648 | 4 | — | 0090-elements-2.js |
| resultText | 3652 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3663 | 40 | — | 0090-elements-2.js |
| supText | 3716 | 1 | — | 0090-elements-2.js |
| topApprox | 3718 | 13 | — | 0090-elements-2.js |
| resultLines | 3732 | 7 | — | 0090-elements-2.js |
| hasUnits | 3740 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3746 | 7 | — | 0090-elements-2.js |
| numberNodes | 3756 | 41 | — | 0090-elements-2.js |
| plainInto | 3798 | 14 | — | 0090-elements-2.js |
| groupText | 3818 | 14 | — | 0090-elements-2.js |
| mathWords | 3836 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3900 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3931 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3968 | 7 | — | 0090-elements-2.js |
| showResult | 3975 | 20 | — | 0090-elements-2.js |
| showReply | 3995 | 1 | — | 0090-elements-2.js |
| fitLines | 3998 | 27 | — | 0090-elements-2.js |
| isMathWord | 4028 | 1 | — | 0090-elements-2.js |
| mathResult | 4031 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4172 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4173 | 6 | — | 0090-elements-2.js |
| endsOpen | 4180 | 1 | — | 0090-elements-2.js |
| localMessage | 4181 | 13 | — | 0090-elements-2.js |
| sayable | 4202 | 1 | — | 0090-elements-2.js |
| POLE | 4203 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4204 | 1 | — | 0090-elements-2.js |
| typedCall | 4206 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4217 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4230 | 1 | — | 0100-giac-1.js |
| casKind | 4231 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4250 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4262 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4272 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4282 | 10 | — | 0100-giac-1.js |
| casHint | 4293 | 13 | — | 0100-giac-1.js |
| casLoad | 4309 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4313 | 9 | — | 0100-giac-1.js |
| casFailText | 4324 | 1 | — | 0100-giac-1.js |
| casPlain | 4331 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4332 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4337 | 6 | — | 0100-giac-1.js |
| casSame | 4345 | 5 | — | 0100-giac-1.js |
| casNum | 4366 | 6 | — | 0100-giac-1.js |
| casClose | 4374 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4379 | 1 | — | 0100-giac-1.js |
| listOf | 4380 | 1 | — | 0100-giac-1.js |
| casCheck | 4381 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4489 | 5 | — | 0100-giac-1.js |
| casDefinite | 4499 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4551 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4583 | 23 | — | 0100-giac-1.js |
| topSplit | 4607 | 9 | — | 0100-giac-1.js |
| casAngled | 4622 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4628 | 12 | — | 0100-giac-1.js |
| casTry | 4640 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4775 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4794 | 68 | — | 0100-giac-1.js |
| topArgs | 4863 | 10 | — | 0100-giac-1.js |
| orderNote | 4877 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4880 | 1 | — | 0100-giac-1.js |
| engineForm | 4881 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4882 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4883 | 44 | — | 0100-giac-1.js |
| exactAgain | 4938 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4949 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4986 | 15 | — | 0100-giac-1.js |
| quantityName | 5001 | 1 | — | 0100-giac-1.js |
| dimText | 5003 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5015 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5020 | 25 | — | 0100-giac-1.js |
| showPreview | 5053 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5065 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5066 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5067 | 36 | — | 0100-giac-1.js |
| inchHint | 5106 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5117 | 1 | — | 0100-giac-1.js |
| symbolNote | 5120 | 20 | — | 0100-giac-1.js |
| inchNote | 5140 | 11 | — | 0100-giac-1.js |
| cutMessage | 5152 | 6 | — | 0100-giac-1.js |
| commit | 5170 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5182 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5447 | 1 | — | 0100-giac-1.js |
| keptStale | 5448 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5450 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5454 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5461 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5505 | 19 | — | 0100-giac-1.js |
| releaseKept | 5526 | 31 | kept | 0100-giac-1.js |
| keptCut | 5563 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5611 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5635 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5645 | 16 | — | 0100-giac-1.js |
| definitionMade | 5661 | 28 | — | 0100-giac-1.js |
| setInput | 5689 | 8 | — | 0100-giac-1.js |
| hasAns | 5703 | 1 | — | 0110-giac-2.js |
| ansResolved | 5704 | 13 | — | 0110-giac-2.js |
| ansAgain | 5722 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5746 | 7 | — | 0110-giac-2.js |
| announce | 5777 | 7 | — | 0110-giac-2.js |
| formBoxes | 5810 | 1 | — | 0110-giac-2.js |
| cfRow | 5812 | 1 | — | 0110-giac-2.js |
| cfCol | 5813 | 1 | — | 0110-giac-2.js |
| cfOp | 5814 | 1 | — | 0110-giac-2.js |
| cfBig | 5815 | 1 | — | 0110-giac-2.js |
| cfT | 5816 | 1 | — | 0110-giac-2.js |
| cfLbl | 5817 | 1 | — | 0110-giac-2.js |
| textWidth | 5917 | 1 | — | 0110-giac-2.js |
| cfTeX | 5919 | 1 | — | 0110-giac-2.js |
| renderTeX | 5920 | 4 | — | 0110-giac-2.js |
| scanBox | 5928 | 11 | — | 0110-giac-2.js |
| boxText | 5940 | 5 | — | 0110-giac-2.js |
| isName | 5945 | 1 | — | 0110-giac-2.js |
| asUnknown | 5948 | 5 | — | 0110-giac-2.js |
| formUnknown | 5956 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5958 | 9 | — | 0110-giac-2.js |
| formVar | 5968 | 5 | — | 0110-giac-2.js |
| formValue | 5973 | 10 | — | 0110-giac-2.js |
| eqNames | 5984 | 4 | — | 0110-giac-2.js |
| countEq | 5988 | 1 | — | 0110-giac-2.js |
| formProblems | 5990 | 36 | — | 0110-giac-2.js |
| formMissing | 6027 | 9 | — | 0110-giac-2.js |
| openForm | 6037 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6160 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6222 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6246 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6296 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6300 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6335 | 7 | — | 0110-giac-2.js |
| showCellPos | 6342 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6347 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6375 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6385 | 1 | — | 0110-giac-2.js |
| buildEquations | 6386 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6420 | 2 | — | 0110-giac-2.js |
| removeEquation | 6422 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6433 | 6 | — | 0110-giac-2.js |
| eqSide | 6440 | 5 | — | 0110-giac-2.js |
| solveExpr | 6445 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6459 | 4 | — | 0110-giac-2.js |
| closeForm | 6463 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6475 | 4 | — | 0110-giac-2.js |
| focusBox | 6482 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6491 | 11 | — | 0110-giac-2.js |
| formEnter | 6505 | 17 | — | 0110-giac-2.js |
| formChanged | 6522 | 67 | — | 0110-giac-2.js |
| revealResult | 6593 | 14 | — | 0110-giac-2.js |
| formInsert | 6608 | 17 | — | 0110-giac-2.js |
| formCalculate | 6625 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6658 | 8 | — | 0110-giac-2.js |
| formRestore | 6666 | 8 | — | 0110-giac-2.js |
| formRemember | 6675 | 19 | — | 0110-giac-2.js |
| keepDraft | 6697 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6702 | 5 | — | 0110-giac-2.js |
| formStep | 6708 | 14 | — | 0110-giac-2.js |
| formClear | 6722 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6733 | 23 | — | 0110-giac-2.js |
| matrixCells | 6757 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6767 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6780 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6797 | 11 | — | 0110-giac-2.js |
| pasteValue | 6810 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6818 | 10 | — | 0110-giac-2.js |
| pastedValues | 6829 | 12 | — | 0110-giac-2.js |
| pasteText | 6843 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6849 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6916 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6925 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6954 | 27 | — | 0110-giac-2.js |
| parseBlock | 6981 | 17 | — | 0110-giac-2.js |
| formPaste | 6998 | 42 | — | 0110-giac-2.js |
| splitTop | 7042 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7053 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7096 | 8 | — | 0110-giac-2.js |
| hasX | 7110 | 1 | — | 0110-giac-2.js |
| r6 | 7111 | 1 | — | 0110-giac-2.js |
| eqVars | 7112 | 4 | — | 0110-giac-2.js |
| formGraphable | 7116 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7136 | 11 | — | 0110-giac-2.js |
| around | 7147 | 1 | — | 0110-giac-2.js |
| pairText | 7148 | 1 | — | 0110-giac-2.js |
| formGraph | 7149 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7233 | 11 | — | 0120-giac-3.js |
| plotSystem | 7245 | 15 | — | 0120-giac-3.js |
| matrixRows | 7271 | 15 | — | 0120-giac-3.js |
| graphRoute | 7286 | 32 | — | 0120-giac-3.js |
| graphOf | 7318 | 23 | — | 0120-giac-3.js |
| graphLabel | 7342 | 2 | — | 0120-giac-3.js |
| plottable | 7349 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7358 | 1 | — | 0120-giac-3.js |
| beforeClose | 7360 | 4 | — | 0120-giac-3.js |
| selectBox | 7366 | 17 | — | 0120-giac-3.js |
| firstPart | 7385 | 5 | — | 0120-giac-3.js |
| referenceParts | 7403 | 1 | — | 0120-giac-3.js |
| referenceText | 7404 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7405 | 1 | — | 0120-giac-3.js |
| lineRefs | 7407 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7408 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7430 | 16 | — | 0120-giac-3.js |
| rowValue | 7476 | 7 | — | 0120-giac-3.js |
| insertText | 7486 | 7 | — | 0120-giac-3.js |
| wrapValue | 7493 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7507 | 7 | — | 0120-giac-3.js |
| roundHowText | 7515 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7521 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7546 | 4 | — | 0120-giac-3.js |
| halfUlp | 7551 | 6 | — | 0120-giac-3.js |
| keptValue | 7564 | 7 | — | 0120-giac-3.js |
| applyUnc | 7573 | 10 | — | 0120-giac-3.js |
| settlePM | 7587 | 1 | — | 0120-giac-3.js |
| settleUnc | 7592 | 21 | — | 0120-giac-3.js |
| pmRight | 7631 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7632 | 1 | — | 0120-giac-3.js |
| lossKind | 7633 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7648 | 1 | — | 0120-giac-3.js |
| lossFound | 7651 | 17 | — | 0120-giac-3.js |
| settleLoss | 7670 | 31 | — | 0120-giac-3.js |
| lossPreview | 7703 | 6 | — | 0120-giac-3.js |
| decParts | 7711 | 6 | — | 0120-giac-3.js |
| sigDigits | 7718 | 1 | — | 0120-giac-3.js |
| roundSig | 7720 | 12 | — | 0120-giac-3.js |
| decAgree | 7733 | 7 | — | 0120-giac-3.js |
| curPrecision | 7741 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7745 | 1 | — | 0120-giac-3.js |
| ansBack | 7761 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7779 | 1 | — | 0120-giac-3.js |
| bigGet | 7785 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7788 | 1 | — | 0120-giac-3.js |
| bigTried | 7789 | 1 | — | 0120-giac-3.js |
| hpGet | 7790 | 1 | — | 0120-giac-3.js |
| selUnc | 7794 | 5 | — | 0120-giac-3.js |
| lineUsable | 7800 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7802 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7806 | 5 | — | 0120-giac-3.js |
| refApprox | 7812 | 12 | — | 0120-giac-3.js |
| refineRefs | 7828 | 31 | — | 0120-giac-3.js |
| askExact | 7865 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7872 | 10 | — | 0120-giac-3.js |
| knowSure | 7884 | 17 | — | 0120-giac-3.js |
| sureRefs | 7902 | 1 | — | 0120-giac-3.js |
| lineAgain | 7908 | 1 | — | 0120-giac-3.js |
| bigExact | 7909 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7951 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7963 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7969 | 4 | — | 0120-giac-3.js |
| insertResult | 7974 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8012 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8021 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8023 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8029 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8030 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8038 | 1 | — | 0120-giac-3.js |
| renderHistory | 8046 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8085 | 4 | — | 0120-giac-3.js |
| drawOlder | 8089 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8104 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8108 | 12 | — | 0120-giac-3.js |
| historyItem | 8121 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8184 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8210 | 16 | — | 0120-giac-3.js |
| oneItems | 8232 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8233 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8234 | 11 | — | 0120-giac-3.js |
| oneLines | 8245 | 14 | — | 0120-giac-3.js |
| edgeFade | 8261 | 6 | — | 0120-giac-3.js |
| fadeSel | 8271 | 1 | — | 0120-giac-3.js |
| fadesIn | 8272 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8285 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8294 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8320 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8371 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8372 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8380 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8414 | 92 | — | 0120-giac-3.js |
| functionOfX | 8509 | 8 | — | 0120-giac-3.js |
| outerParens | 8518 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8537 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8596 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8606 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8616 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8629 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8633 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8645 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8658 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8661 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8681 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8687 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8688 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8695 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8724 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8725 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8729 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8749 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8864 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8911 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9100 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9165 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9197 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9218 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10330 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10342 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10365 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10368 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10374 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10375 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10396 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10397 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10409 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10420 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10482 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10521 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10650 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10692 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10699 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10700 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10713 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10714 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10715 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10721 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10747 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10755 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10821 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10863 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10872 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10881 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10890 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10900 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10914 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10930 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10935 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10947 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10948 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10950 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10953 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10960 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10972 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10973 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10975 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10984 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10999 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11010 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11011 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11028 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11044 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11059 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11073 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11074 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11076 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11123 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11141 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11149 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11170 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11171 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11182 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11195 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11229 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11243 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11397 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11406 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11424 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11433 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11454 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11460 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11481 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11487 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11497 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11512 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11544 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11549 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11588 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11617 | 17 | — | 0150-a-line-of-the.js |
| panel | 11636 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11681 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11750 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11758 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11779 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11784 | 14 | — | 0160-examples.js |
| runStarter | 11798 | 6 | nextOpts | 0160-examples.js |
| useExample | 11948 | 5 | — | 0160-examples.js |
| openExamples | 11953 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11987 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12022 | 7 | — | 0170-catalogs.js |
| catName | 12066 | 1 | — | 0170-catalogs.js |
| openCatalog | 12185 | 73 | — | 0170-catalogs.js |
| catalogRow | 12258 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12292 | 11 | — | 0170-catalogs.js |
| useItem | 12303 | 5 | — | 0170-catalogs.js |
| unitText | 12345 | 5 | — | 0170-catalogs.js |
| loadSugData | 12350 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12357 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12385 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12401 | 15 | — | 0170-catalogs.js |
| unitsIn | 12418 | 14 | — | 0170-catalogs.js |
| unitNote | 12432 | 1 | — | 0170-catalogs.js |
| conversionChips | 12448 | 13 | — | 0170-catalogs.js |
| nameChips | 12463 | 40 | — | 0170-catalogs.js |
| unitCategory | 12504 | 4 | — | 0170-catalogs.js |
| showSuggest | 12508 | 11 | — | 0170-catalogs.js |
| applySuggest | 12520 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12541 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12583 | 62 | — | 0170-catalogs.js |
| argContext | 12650 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12668 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12704 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12732 | 1 | — | 0180-plot.js |
| topParts | 12734 | 12 | — | 0180-plot.js |
| topEquals | 12747 | 9 | — | 0180-plot.js |
| lineItems | 12759 | 28 | — | 0180-plot.js |
| equal2dKey | 12791 | 1 | — | 0180-plot.js |
| equal2dFor | 12792 | 9 | — | 0180-plot.js |
| plotItems | 12801 | 7 | — | 0180-plot.js |
| itemDefines | 12811 | 1 | — | 0180-plot.js |
| boxKind | 12825 | 1 | — | 0180-plot.js |
| tRange | 12827 | 1 | — | 0180-plot.js |
| sampleCurve | 12829 | 27 | — | 0180-plot.js |
| marchCells | 12858 | 48 | — | 0180-plot.js |
| gridAxis | 12906 | 1 | — | 0180-plot.js |
| computeImplicit | 12908 | 50 | — | 0180-plot.js |
| implicitWindow | 12959 | 8 | — | 0180-plot.js |
| shownExpr | 12970 | 1 | — | 0180-plot.js |
| setItems | 12971 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13012 | 1 | — | 0190-sliders.js |
| sliderLetters | 13014 | 13 | — | 0190-sliders.js |
| withSliders | 13028 | 4 | — | 0190-sliders.js |
| sliderOf | 13035 | 9 | — | 0190-sliders.js |
| sliderSet | 13044 | 5 | — | 0190-sliders.js |
| sliderValues | 13049 | 5 | — | 0190-sliders.js |
| sliderShown | 13054 | 1 | — | 0190-sliders.js |
| sliderBox | 13057 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13183 | 22 | — | 0190-sliders.js |
| sliderGif | 13207 | 39 | — | 0190-sliders.js |
| frameWithBand | 13247 | 12 | — | 0190-sliders.js |
| closedCurve | 13261 | 6 | — | 0190-sliders.js |
| selfCrossings | 13273 | 35 | — | 0190-sliders.js |
| crossesItself | 13308 | 38 | — | 0190-sliders.js |
| overlapShare | 13349 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13385 | 1 | — | 0190-sliders.js |
| curveValue | 13386 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13402 | 23 | — | 0190-sliders.js |
| computeCurves | 13425 | 12 | — | 0190-sliders.js |
| curvesBox | 13438 | 8 | — | 0190-sliders.js |
| drawCurves | 13446 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13466 | 10 | — | 0190-sliders.js |
| openPlot | 13476 | 204 | — | 0190-sliders.js |
| openPlotWith | 13688 | 30 | — | 0190-sliders.js |
| askEngine | 13724 | 4 | — | 0190-sliders.js |
| numValue | 13732 | 5 | — | 0190-sliders.js |
| exactText | 13738 | 4 | — | 0190-sliders.js |
| withoutC | 13745 | 8 | — | 0190-sliders.js |
| applyPending | 13754 | 45 | — | 0190-sliders.js |
| compute | 13799 | 98 | — | 0190-sliders.js |
| autoView | 13897 | 50 | — | 0190-sliders.js |
| ctlRoom | 13948 | 4 | — | 0190-sliders.js |
| withoutRoom | 13953 | 5 | — | 0190-sliders.js |
| gifRoom | 13959 | 5 | — | 0190-sliders.js |
| niceStep | 13964 | 6 | — | 0190-sliders.js |
| engineNum | 13971 | 3 | — | 0190-sliders.js |
| fmt | 13975 | 7 | — | 0190-sliders.js |
| gridValues | 13984 | 8 | — | 0190-sliders.js |
| viewOk | 13993 | 4 | — | 0190-sliders.js |
| draw | 13997 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14108 | 27 | — | 0190-sliders.js |
| shortValue | 14137 | 10 | — | 0190-sliders.js |
| zoom | 14147 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14178 | 134 | — | 0190-sliders.js |
| showPoint | 14312 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14338 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14386 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14387 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14392 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14408 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14412 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14413 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14428 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14457 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14467 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14488 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14540 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14544 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14545 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14547 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14551 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14562 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14573 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14584 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14609 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14624 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14645 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14652 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14659 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14678 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14698 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14711 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14738 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14740 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14745 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14758 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14766 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14768 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14787 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14810 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14816 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14824 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14843 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14874 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14886 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14899 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14901 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14906 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14912 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14913 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14915 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14916 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14923 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14941 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14968 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15036 | 62 | — | 0230-area.js |
| syncAreaBox | 15099 | 8 | — | 0230-area.js |
| setAreaOpen | 15109 | 11 | — | 0230-area.js |
| revToggled | 15122 | 11 | — | 0230-area.js |
| revFailed | 15141 | 6 | — | 0230-area.js |
| revLit | 15147 | 1 | — | 0230-area.js |
| revTo3d | 15148 | 25 | — | 0230-area.js |
| revHint | 15175 | 13 | — | 0230-area.js |
| revReady | 15190 | 7 | — | 0230-area.js |
| buildShapes | 15201 | 27 | — | 0230-area.js |
| buildShapes2d | 15228 | 1 | — | 0230-area.js |
| drawShape2d | 15231 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15242 | 23 | — | 0230-area.js |
| areaG | 15265 | 1 | — | 0230-area.js |
| areaTyped | 15269 | 1 | — | 0230-area.js |
| areaPairChanged | 15270 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15342 | 16 | — | 0230-area.js |
| findCrossings | 15362 | 34 | — | 0230-area.js |
| crossingsOver | 15399 | 12 | — | 0230-area.js |
| niceNumber | 15413 | 14 | — | 0230-area.js |
| short | 15427 | 1 | — | 0230-area.js |
| numberPart | 15429 | 4 | — | 0230-area.js |
| splitRoots | 15434 | 8 | — | 0230-area.js |
| computeArea | 15445 | 11 | — | 0230-area.js |
| areaKey | 15457 | 4 | — | 0230-area.js |
| showAreaMode | 15461 | 7 | — | 0230-area.js |
| setAreaMode | 15468 | 11 | — | 0230-area.js |
| revealArea | 15480 | 9 | — | 0230-area.js |
| computeAreaOnly | 15490 | 75 | — | 0230-area.js |
| seriesY | 15567 | 11 | — | 0230-area.js |
| drawArea | 15578 | 88 | — | 0230-area.js |
| fmtK | 15667 | 5 | — | 0230-area.js |
| revState | 15673 | 4 | — | 0230-area.js |
| revUndoable | 15677 | 12 | — | 0230-area.js |
| revRestore | 15689 | 7 | — | 0230-area.js |
| revOpen | 15697 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15716 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15717 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15719 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15724 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15736 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15739 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15753 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15787 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15794 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15802 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15822 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15832 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15836 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15891 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15893 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16031 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16058 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16139 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16283 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16315 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16328 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16344 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16345 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16347 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16359 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16372 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16379 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16383 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16394 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16600 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16617 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16783 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16801 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16804 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16828 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16848 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16855 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16880 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16893 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16959 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17073 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17108 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17121 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17151 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17173 | 1 | — | 0260-volume.js |
| shapeTo3d | 17175 | 7 | — | 0260-volume.js |
| buildVolume3d | 17182 | 143 | — | 0260-volume.js |
| volumeAuto | 17327 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17339 | 6 | — | 0260-volume.js |
| drawSphere | 17347 | 25 | — | 0260-volume.js |
| clearVolume | 17373 | 8 | — | 0260-volume.js |
| setVolumeShade | 17383 | 15 | — | 0260-volume.js |
| solidNow | 17406 | 7 | — | 0260-volume.js |
| showSolidValues | 17413 | 17 | — | 0260-volume.js |
| solidRefresh | 17431 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17436 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17443 | 30 | — | 0260-volume.js |
| volumeSetup | 17474 | 10 | — | 0260-volume.js |
| realRegion | 17494 | 10 | — | 0260-volume.js |
| findRealRegion | 17504 | 58 | — | 0260-volume.js |
| signChanges | 17563 | 9 | — | 0260-volume.js |
| polar | 17572 | 1 | — | 0260-volume.js |
| regionExpr | 17575 | 6 | — | 0260-volume.js |
| regionNumeric | 17583 | 10 | — | 0260-volume.js |
| regionDigits | 17594 | 1 | — | 0260-volume.js |
| regionExact | 17600 | 1 | — | 0260-volume.js |
| regionIntegral | 17603 | 9 | — | 0260-volume.js |
| aboutValue | 17613 | 1 | — | 0260-volume.js |
| computeVolume | 17616 | 32 | — | 0260-volume.js |
| encOffer | 17651 | 9 | — | 0260-volume.js |
| computeSurface | 17662 | 64 | — | 0260-volume.js |
| encD | 17749 | 1 | — | 0260-volume.js |
| encGrid | 17751 | 5 | — | 0260-volume.js |
| encParts | 17757 | 22 | — | 0260-volume.js |
| encEdge | 17781 | 14 | — | 0260-volume.js |
| nearSimples | 17796 | 12 | — | 0260-volume.js |
| nearSimple | 17808 | 1 | — | 0260-volume.js |
| shiftSq | 17810 | 1 | — | 0260-volume.js |
| encValues | 17812 | 1 | — | 0260-volume.js |
| encRound | 17814 | 39 | — | 0260-volume.js |
| encRect | 17855 | 33 | — | 0260-volume.js |
| encSum | 17890 | 28 | — | 0260-volume.js |
| encNumeric | 17920 | 6 | — | 0260-volume.js |
| encText | 17927 | 12 | — | 0260-volume.js |
| encExpr | 17941 | 13 | — | 0260-volume.js |
| encIntegral | 17956 | 20 | — | 0260-volume.js |
| encRegion | 17979 | 34 | — | 0260-volume.js |
| computeEnclosed | 18014 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18104 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18105 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18118 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18130 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18151 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18153 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18252 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18324 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18341 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18341 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18343 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18350 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18365 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18373 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18379 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18413 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18423 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18435 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18519 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18525 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18534 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18607 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18609 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18618 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18643 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18674 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18740 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18760 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18773 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18784 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18785 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18791 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18841 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18842 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18848 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18872 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18881 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18912 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18919 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18922 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18929 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18947 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18951 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18975 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18982 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18987 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18988 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19172 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19185 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19235 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19243 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19259 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19293 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19311 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19312 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19319 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19325 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19337 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19342 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19357 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19376 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19397 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19447 | 10 | — | 0290-3d-plot-1.js |
| labText | 19458 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19461 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19462 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19473 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19488 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19493 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19512 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19527 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19556 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19558 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19560 | 1 | — | 0290-3d-plot-1.js |
| digits | 19562 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19572 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19576 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19583 | 29 | — | 0290-3d-plot-1.js |
| digText | 19613 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19622 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19624 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19626 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19630 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19642 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19722 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19731 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19747 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19754 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19927 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19954 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19983 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20004 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20016 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20029 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20042 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20102 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20105 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20134 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20212 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20243 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20285 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20331 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20338 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20344 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20353 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20358 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20364 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20365 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20366 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20370 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20371 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20372 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20380 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20432 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20456 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20513 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20543 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20574 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20598 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20605 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20660 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20667 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20878 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20897 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20940 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20943 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20944 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20946 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20950 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20956 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21071 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21120 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21140 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21275 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21288 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21345 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21466 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21631 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21674 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21874 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21895 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21897 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21908 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21927 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21958 | 1 | — | 0310-3d-plot-3.js |
| pp | 21960 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21963 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21970 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21980 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21987 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22025 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22065 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22073 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22080 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22110 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22112 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22119 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22136 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22150 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22225 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22340 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22410 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22439 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22492 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22517 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22576 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22588 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22840 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22844 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23627 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23640 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23661 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23692 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23913 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23915 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23924 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23925 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23927 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23930 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23931 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23937 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23948 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23949 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23962 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23995 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24009 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24029 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24052 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24076 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24097 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24112 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24132 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24158 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24168 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24191 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24204 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24230 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24760 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24766 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24768 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24787 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24845 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24849 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24855 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24863 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24875 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25078 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25081 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25084 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25085 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25086 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25112 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25119 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25131 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25140 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25160 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25183 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25189 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25193 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25212 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25250 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25294 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25328 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25330 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25331 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25337 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25339 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25351 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25364 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25376 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25387 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25406 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25419 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25441 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25448 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25460 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25465 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25510 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25538 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25553 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25590 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25658 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25871 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25896 | 14 | — | 0380-user-definitions.js |
| noteNames | 25911 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25927 | 26 | — | 0380-user-definitions.js |
| renameDef | 25957 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25966 | 1 | — | 0380-user-definitions.js |
| openDefs | 25967 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26114 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26122 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26141 | 9 | — | 0390-exchange-rates.js |
| openRates | 26150 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26184 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26194 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26195 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26204 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26215 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26225 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26269 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26290 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26302 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26315 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26328 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26329 | 28 | — | 0400-history-search-selection.js |
| selKey | 26362 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26363 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26387 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26412 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26420 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26448 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26456 | 12 | — | 0400-history-search-selection.js |
| selMore | 26468 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26541 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26546 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26558 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26559 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26575 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26584 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26609 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26634 | 12 | — | 0410-memory-keys.js |
| showMemory | 26646 | 6 | — | 0410-memory-keys.js |
| memOp | 26658 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26675 | 3 | — | 0410-memory-keys.js |
| memAdd | 26678 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26728 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26745 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26755 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26761 | 5 | — | 0420-what-is-new.js |
| closeNews | 26768 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26769 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26814 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26837 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26838 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26841 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26852 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26854 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26883 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26893 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26898 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26907 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26957 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26959 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26975 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26984 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26993 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27011 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27033 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27051 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27060 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27077 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27080 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27086 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27095 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27105 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27116 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27140 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27161 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27162 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27176 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27182 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27188 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27203 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27307 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27314 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27342 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27348 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27357 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27364 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27373 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27378 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27383 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27384 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27385 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27394 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27399 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27410 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27417 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27441 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27444 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27461 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27492 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27499 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27502 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27505 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27509 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27520 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27539 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27758 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27776 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27778 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27786 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27789 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27798 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27805 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27812 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27840 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27841 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27845 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27857 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27871 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27933 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27966 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28055 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28068 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28101 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28164 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28166 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28202 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28227 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28230 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28235 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28248 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28258 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28262 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28323 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28333 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28343 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28446 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28521 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28571 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28644 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28684 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28689 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28695 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28753 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28760 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28762 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28782 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28783 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28789 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28790 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28836 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28851 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28855 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28861 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28867 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28913 | 1 | — | 0450-conversion.js |
| fuelFrom | 28914 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28917 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28936 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28938 | 5 | — | 0460-statistics-1.js |
| statNum | 28944 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28959 | 5 | — | 0460-statistics-1.js |
| statVal | 28968 | 4 | — | 0460-statistics-1.js |
| statPlain | 28980 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28991 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29003 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29015 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29028 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29035 | 4 | — | 0460-statistics-1.js |
| statMedian | 29045 | 1 | — | 0460-statistics-1.js |
| statSum | 29049 | 5 | — | 0460-statistics-1.js |
| statOne | 29055 | 17 | — | 0460-statistics-1.js |
| allSame | 29075 | 1 | — | 0460-statistics-1.js |
| statLine | 29078 | 17 | — | 0460-statistics-1.js |
| statR2 | 29097 | 10 | — | 0460-statistics-1.js |
| statModels | 29108 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29227 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29237 | 14 | — | 0460-statistics-1.js |
| slipKey | 29279 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29281 | 155 | — | 0460-statistics-1.js |
| importDecode | 29451 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29468 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29489 | 7 | — | 0460-statistics-1.js |
| importParse | 29497 | 33 | — | 0460-statistics-1.js |
| importFailText | 29530 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29541 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29556 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29631 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29655 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29661 | 2 | — | 0460-statistics-1.js |
| noteWord | 29665 | 1 | — | 0460-statistics-1.js |
| noteUses | 29667 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29681 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30357 | 9 | — | 0460-statistics-1.js |
| DISTS | 30367 | 7 | — | 0460-statistics-1.js |
| distCheck | 30376 | 7 | — | 0460-statistics-1.js |
| distPdf | 30384 | 14 | — | 0460-statistics-1.js |
| distMoments | 30419 | 7 | — | 0470-statistics-2.js |
| distRange | 30426 | 8 | — | 0470-statistics-2.js |
| distExpr | 30440 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30457 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30500 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30528 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30544 | 8 | — | 0470-statistics-2.js |
| tickNum | 30552 | 1 | — | 0470-statistics-2.js |
| binStep | 30556 | 10 | — | 0470-statistics-2.js |
| statPoly | 30567 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30588 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30590 | 1 | — | 0470-statistics-2.js |
| statsNow | 30596 | 1 | — | 0470-statistics-2.js |
| statsWith | 30603 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30615 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30638 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30652 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31390 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31775 | 1 | — | 0480-tools-1.js |
| toolMatches | 31776 | 6 | — | 0480-tools-1.js |
| toolTexts | 31787 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31800 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31809 | 4 | — | 0480-tools-1.js |
| toolMoment | 31818 | 1 | — | 0480-tools-1.js |
| toolCopy | 31819 | 1 | — | 0480-tools-1.js |
| toolKeep | 31820 | 1 | — | 0480-tools-1.js |
| toolMemo | 31822 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31823 | 1 | — | 0480-tools-1.js |
| itApi | 31824 | 8 | — | 0480-tools-1.js |
| loadCAD | 31833 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31839 | 4 | — | 0480-tools-1.js |
| cadApi | 31843 | 12 | — | 0480-tools-1.js |
| openCAD | 31855 | 4 | — | 0480-tools-1.js |
| pickCad | 31861 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31886 | 8 | — | 0480-tools-1.js |
| cadArrived | 31894 | 26 | — | 0480-tools-1.js |
| loadAR | 31921 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31924 | 4 | — | 0480-tools-1.js |
| arApi | 31930 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31937 | 3 | — | 0480-tools-1.js |
| loadTech | 31943 | 4 | — | 0480-tools-1.js |
| jsonOf | 31947 | 1 | — | 0480-tools-1.js |
| techApi | 31948 | 23 | — | 0480-tools-1.js |
| openTech | 31971 | 3 | — | 0480-tools-1.js |
| addToolLine | 31976 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31990 | 1 | — | 0480-tools-1.js |
| itKindOf | 31995 | 15 | — | 0480-tools-1.js |
| itWork | 32010 | 4 | — | 0480-tools-1.js |
| itPreview | 32015 | 8 | — | 0480-tools-1.js |
| itCommit | 32024 | 8 | — | 0480-tools-1.js |
| updateItBand | 32035 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32051 | 3 | — | 0480-tools-1.js |
| useTool | 32054 | 11 | — | 0480-tools-1.js |
| toolRow | 32065 | 5 | — | 0480-tools-1.js |
| openTools | 32070 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32136 | 2 | — | 0480-tools-1.js |
| PV | 32139 | 23 | — | 0480-tools-1.js |
| PHYS | 32164 | 144 | — | 0480-tools-1.js |
| sigDigits | 32309 | 8 | — | 0480-tools-1.js |
| sigRound | 32319 | 13 | — | 0480-tools-1.js |
| unitShow | 32333 | 1 | — | 0480-tools-1.js |
| supNum | 32334 | 1 | — | 0480-tools-1.js |
| unitDim | 32337 | 8 | — | 0480-tools-1.js |
| physValue | 32347 | 14 | — | 0480-tools-1.js |
| physParse | 32362 | 6 | — | 0480-tools-1.js |
| physSolve | 32369 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32410 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32611 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32612 | 1 | — | 0480-tools-1.js |
| prRng | 32615 | 5 | — | 0480-tools-1.js |
| prGcd | 32620 | 1 | — | 0480-tools-1.js |
| prQ | 32621 | 1 | — | 0480-tools-1.js |
| prQtext | 32622 | 1 | — | 0480-tools-1.js |
| prPoly | 32625 | 9 | — | 0480-tools-1.js |
| prMake | 32635 | 75 | — | 0480-tools-1.js |
| prSteps | 32711 | 1 | — | 0480-tools-1.js |
| prAsk | 32712 | 6 | — | 0480-tools-1.js |
| prAnswer | 32719 | 8 | — | 0480-tools-1.js |
| prParts | 32728 | 7 | — | 0480-tools-1.js |
| prJudge | 32736 | 23 | — | 0480-tools-1.js |
| prHint | 32760 | 11 | — | 0480-tools-1.js |
| prRedo | 32771 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32772 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32773 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32777 | 2 | — | 0480-tools-1.js |
| prIsIT | 32779 | 1 | — | 0480-tools-1.js |
| prSub | 32780 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32781 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32782 | 76 | — | 0480-tools-1.js |
| prAskIT | 32858 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32884 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32896 | 18 | — | 0480-tools-1.js |
| prHintIT | 32915 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32943 | 32 | — | 0480-tools-1.js |
| itGoName | 33091 | 6 | — | 0490-tools-2.js |
| itGo | 33097 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33102 | 23 | — | 0490-tools-2.js |
| openITIndex | 33125 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33139 | 13 | — | 0490-tools-2.js |
| prPrint | 33152 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33162 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33272 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33356 | 1 | — | 0490-tools-2.js |
| cardOf | 33365 | 1 | — | 0490-tools-2.js |
| levelName | 33366 | 1 | — | 0490-tools-2.js |
| openLearn | 33367 | 30 | — | 0490-tools-2.js |
| cardGraph | 33398 | 34 | — | 0490-tools-2.js |
| cardExample | 33436 | 18 | — | 0490-tools-2.js |
| cardSection | 33454 | 1 | — | 0490-tools-2.js |
| symLearned | 33471 | 1 | — | 0490-tools-2.js |
| symDictInto | 33472 | 26 | — | 0490-tools-2.js |
| symExample | 33502 | 7 | — | 0490-tools-2.js |
| symSlider | 33510 | 25 | — | 0490-tools-2.js |
| openSymCard | 33536 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33563 | 33 | — | 0490-tools-2.js |
| openCard | 33597 | 34 | — | 0490-tools-2.js |
| autoArgs | 33632 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33642 | 27 | — | 0490-tools-2.js |
| keyWhere | 33673 | 8 | — | 0490-tools-2.js |
| howShown | 33681 | 1 | — | 0490-tools-2.js |
| howGo | 33682 | 1 | — | 0490-tools-2.js |
| howRow | 33683 | 9 | — | 0490-tools-2.js |
| cardForLine | 33693 | 24 | — | 0490-tools-2.js |
| cardKeys | 33718 | 1 | — | 0490-tools-2.js |
| cardHow | 33723 | 7 | — | 0490-tools-2.js |
| lsE | 33731 | 1 | — | 0490-tools-2.js |
| lsS | 33732 | 1 | — | 0490-tools-2.js |
| lessonFill | 33743 | 10 | — | 0490-tools-2.js |
| prHow | 33754 | 1 | — | 0490-tools-2.js |
| unitSheet | 33757 | 10 | — | 0490-tools-2.js |
| newestLine | 33770 | 1 | — | 0490-tools-2.js |
| openToolId | 33771 | 1 | — | 0490-tools-2.js |
| open3dTry | 33772 | 7 | — | 0490-tools-2.js |
| needLine | 33779 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33780 | 36 | — | 0490-tools-2.js |
| openAppCard | 33816 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33835 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33840 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33848 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33860 | 8 | — | 0500-lists.js |
| openLists | 33868 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33878 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33944 | 2 | — | 0510-result-actions.js |
| copyActs | 33946 | 1 | — | 0510-result-actions.js |
| valueSheet | 33947 | 6 | — | 0510-result-actions.js |
| resultSheet | 33961 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33974 | 7 | — | 0510-result-actions.js |
| keepResult | 33988 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34161 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34366 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34403 | 10 | — | 0520-settings.js |
| fitBar | 34419 | 8 | — | 0520-settings.js |
| fitEntry | 34437 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34453 | 10 | — | 0520-settings.js |
| precisionSheet | 34464 | 14 | — | 0520-settings.js |
| cycle | 34478 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34504 | 5 | — | 0530-about.js |
| shareApp | 34510 | 6 | — | 0530-about.js |
| sendFeedback | 34518 | 9 | — | 0530-about.js |
| openAbout | 34527 | 51 | — | 0530-about.js |
| loadLicenses | 34579 | 10 | — | 0530-about.js |
| openLicenses | 34589 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34619 | 1 | — | 0540-pro.js |
| proPrompt | 34625 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34662 | 5 | — | 0540-pro.js |
| openTerms | 34670 | 1 | — | 0540-pro.js |
| cautionLine | 34676 | 4 | — | 0540-pro.js |
| joinSentences | 34681 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34686 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34698 | 1 | — | 0540-pro.js |
| PRO_LINE | 34700 | 24 | — | 0540-pro.js |
| PRO_INFO | 34725 | 32 | — | 0540-pro.js |
| proFeatures | 34761 | 7 | — | 0540-pro.js |
| proIco | 34791 | 6 | — | 0540-pro.js |
| freeFeatures | 34798 | 6 | — | 0540-pro.js |
| openPro | 34804 | 7 | — | 0540-pro.js |
| proStrip | 34815 | 18 | — | 0540-pro.js |
| fillPro | 34833 | 78 | — | 0540-pro.js |
| buyPro | 34911 | 4 | — | 0540-pro.js |
| restorePro | 34915 | 5 | — | 0540-pro.js |
| proChanged | 34921 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34937 | 30 | — | 0550-export.js |
| plainNumber | 34972 | 4 | — | 0550-export.js |
| clearHistImport | 34984 | 4 | histImport | 0550-export.js |
| importHistory | 34988 | 6 | histImport | 0550-export.js |
| csvContext | 35009 | 6 | — | 0550-export.js |
| readContext | 35015 | 13 | — | 0550-export.js |
| mapSnapshot | 35028 | 1 | — | 0550-export.js |
| fitFormOk | 35033 | 1 | — | 0550-export.js |
| histArith | 35039 | 28 | — | 0550-export.js |
| histValueOk | 35067 | 1 | — | 0550-export.js |
| histDec | 35075 | 1 | — | 0550-export.js |
| histKindCell | 35083 | 1 | — | 0550-export.js |
| histValueCell | 35090 | 1 | — | 0550-export.js |
| histSolFits | 35093 | 9 | — | 0550-export.js |
| histValueFits | 35105 | 21 | — | 0550-export.js |
| histToolFromFile | 35130 | 15 | — | 0550-export.js |
| histKeyExpr | 35146 | 1 | — | 0550-export.js |
| histFromComma | 35148 | 7 | — | 0550-export.js |
| histFromFile | 35159 | 6 | — | 0550-export.js |
| histExprFromFile | 35168 | 4 | — | 0550-export.js |
| histMinute | 35174 | 1 | — | 0550-export.js |
| histFileSame | 35187 | 23 | — | 0550-export.js |
| histAnswerKey | 35213 | 6 | — | 0550-export.js |
| histSameLine | 35222 | 2 | — | 0550-export.js |
| renumberRead | 35228 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35243 | 6 | — | 0550-export.js |
| parseHistoryFile | 35250 | 91 | — | 0550-export.js |
| histCsvKey | 35366 | 1 | — | 0550-export.js |
| readHistoryFile | 35375 | 85 | histPinned | 0550-export.js |
| historyFileText | 35464 | 1 | — | 0550-export.js |
| exportHistory | 35467 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35498 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35503 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35511 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35521 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35527 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35536 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35554 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35584 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35607 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35614 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35649 | 7 | — | 0570-back-pause.js |
| resetKeys | 35660 | 5 | — | 0570-back-pause.js |
| resetSheet | 35665 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35690 | 12 | — | 0570-back-pause.js |
| undoReady | 35704 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35708 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35710 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35713 | 7 | — | 0570-back-pause.js |
| resetAll | 35720 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35750 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35759 | 23 | — | 0570-back-pause.js |
| defsOf | 35782 | 1 | — | 0570-back-pause.js |
| namesGone | 35784 | 10 | — | 0570-back-pause.js |
| putBackLater | 35797 | 7 | — | 0570-back-pause.js |
| lostSheet | 35806 | 10 | — | 0570-back-pause.js |
| resetUndo | 35816 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35877 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35886 | 4 | — | 0570-back-pause.js |
| plainObj | 35890 | 1 | — | 0570-back-pause.js |
| keptInner | 35892 | 1 | — | 0570-back-pause.js |
| nameOk | 35894 | 1 | — | 0570-back-pause.js |
| textOk | 35895 | 1 | — | 0570-back-pause.js |
| defVarOk | 35896 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35897 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35900 | 2 | — | 0570-back-pause.js |
| backupValue | 35903 | 56 | — | 0570-back-pause.js |
| backupCheck | 35962 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36011 | 4 | — | 0570-back-pause.js |
| utf8Size | 36036 | 10 | — | 0570-back-pause.js |
| megabytes | 36046 | 1 | — | 0570-back-pause.js |
| groupedInt | 36047 | 1 | — | 0570-back-pause.js |
| backupOver | 36049 | 35 | — | 0570-back-pause.js |
| backupData | 36085 | 24 | — | 0570-back-pause.js |
| backupExport | 36109 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36146 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36160 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36178 | 13 | — | 0570-back-pause.js |
| backupArrived | 36192 | 7 | — | 0570-back-pause.js |
| backupSheet | 36200 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36230 | 1 | — | 0570-back-pause.js |
| defineEach | 36232 | 12 | — | 0570-back-pause.js |
| backupApply | 36244 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36295 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36296 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36329 | 3 | — | 0580-boot.js |
| activeSkin | 36332 | 1 | — | 0580-boot.js |
| skinFace | 36334 | 6 | — | 0580-boot.js |
| openSettingAt | 36341 | 8 | — | 0580-boot.js |
| openThemes | 36350 | 5 | — | 0580-boot.js |
| closeSkinTip | 36360 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36361 | 21 | skinTip | 0580-boot.js |
| tellBars | 36385 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36395 | 7 | — | 0580-boot.js |
| addKeyHint | 36403 | 4 | — | 0580-boot.js |
| syncKeyHints | 36407 | 6 | — | 0580-boot.js |
| fitKeyHints | 36415 | 13 | — | 0580-boot.js |
| applyTheme | 36429 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36460 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36484 | 20 | — | 0580-boot.js |
| chooseLanguage | 36507 | 5 | — | 0580-boot.js |
| langAutoLabel | 36513 | 5 | — | 0580-boot.js |
| langAutoNote | 36518 | 1 | — | 0580-boot.js |
| setLanguage | 36519 | 25 | — | 0580-boot.js |
| boot | 36568 | 28 | — | 0580-boot.js |
| startupMark | 36601 | 8 | — | 0580-boot.js |
| startEngine | 36609 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
