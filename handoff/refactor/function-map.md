# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,675、ページの関数の一番上の関数 1,599、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22853 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30661 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29690 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24239 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22597 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5194 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27548 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25667 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34170 | 205 | settings | 0520-settings.js |
| openPlot | 13485 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16403 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24884 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21683 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32419 | 193 | tools | 0480-tools-1.js |
| openWhole | 8923 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18997 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31399 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20676 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19763 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16626 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21475 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29290 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11252 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25976 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32173 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17191 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16148 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15902 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14187 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21149 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11414 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1645 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2636 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27782 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1519 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10675 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1652 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2142 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2377 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26149 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8057 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2601 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26277 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29563 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1649 | 46 | 2 | keepLine, releaseKept |
| histSel | 1627 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1654 | 7 | 2 | liveCell, liveCellOff |
| page | 1936 | 7 | 2 | setPage, settingsChanged |
| sugData | 12328 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36303 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1627 | 4 | 2 | closeNews, showNews |
| memory | 1629 | 4 | 2 | memAdd, memOp |
| fromBand | 1655 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 534 | 3 | 2 | ansAgain, ansBack |
| committing | 5171 | 3 | 2 | commit, commitWork |
| stopping | 5171 | 3 | 2 | commit, commitWork |
| skinTip | 36368 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1627 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1654 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1725 | 2 | 2 | autoFold, foldKeys |
| refitT | 709 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 790 | 1 | 2 | openSettings, saveSettings |
| livePending | 1653 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5171 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11787 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12328 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34990 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26992 | 4 | 1 | digitsMark |
| histReveal | 1658 | 3 | 1 | revealHistLine |
| pinch | 1785 | 3 | 1 | bindPinch |
| engineName | 34503 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 544 | 2 | 1 | setAnsFromPage |
| liveRes | 1653 | 2 | 1 | showPreview |
| progEl | 2314 | 2 | 1 | progBand |
| previewTimer | 3199 | 2 | 1 | exprChanged |
| busyTimer | 5171 | 2 | 1 | commitWork |
| flashTimer | 5465 | 2 | 1 | flashRecorded |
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
| casSigned | 4643 | 9 | — | 0100-giac-1.js |
| casTry | 4652 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4787 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4806 | 68 | — | 0100-giac-1.js |
| topArgs | 4875 | 10 | — | 0100-giac-1.js |
| orderNote | 4889 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4892 | 1 | — | 0100-giac-1.js |
| engineForm | 4893 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4894 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4895 | 44 | — | 0100-giac-1.js |
| exactAgain | 4950 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4961 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4998 | 15 | — | 0100-giac-1.js |
| quantityName | 5013 | 1 | — | 0100-giac-1.js |
| dimText | 5015 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5027 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5032 | 25 | — | 0100-giac-1.js |
| showPreview | 5065 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5077 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5078 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5079 | 36 | — | 0100-giac-1.js |
| inchHint | 5118 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5129 | 1 | — | 0100-giac-1.js |
| symbolNote | 5132 | 20 | — | 0100-giac-1.js |
| inchNote | 5152 | 11 | — | 0100-giac-1.js |
| cutMessage | 5164 | 6 | — | 0100-giac-1.js |
| commit | 5182 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5194 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5459 | 1 | — | 0100-giac-1.js |
| keptStale | 5460 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5462 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5466 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5473 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5517 | 19 | — | 0100-giac-1.js |
| releaseKept | 5538 | 31 | kept | 0100-giac-1.js |
| keptCut | 5575 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5623 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5647 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5657 | 16 | — | 0100-giac-1.js |
| definitionMade | 5673 | 28 | — | 0100-giac-1.js |
| setInput | 5701 | 8 | — | 0100-giac-1.js |
| hasAns | 5715 | 1 | — | 0110-giac-2.js |
| ansResolved | 5716 | 13 | — | 0110-giac-2.js |
| ansAgain | 5734 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5758 | 7 | — | 0110-giac-2.js |
| announce | 5789 | 7 | — | 0110-giac-2.js |
| formBoxes | 5822 | 1 | — | 0110-giac-2.js |
| cfRow | 5824 | 1 | — | 0110-giac-2.js |
| cfCol | 5825 | 1 | — | 0110-giac-2.js |
| cfOp | 5826 | 1 | — | 0110-giac-2.js |
| cfBig | 5827 | 1 | — | 0110-giac-2.js |
| cfT | 5828 | 1 | — | 0110-giac-2.js |
| cfLbl | 5829 | 1 | — | 0110-giac-2.js |
| textWidth | 5929 | 1 | — | 0110-giac-2.js |
| cfTeX | 5931 | 1 | — | 0110-giac-2.js |
| renderTeX | 5932 | 4 | — | 0110-giac-2.js |
| scanBox | 5940 | 11 | — | 0110-giac-2.js |
| boxText | 5952 | 5 | — | 0110-giac-2.js |
| isName | 5957 | 1 | — | 0110-giac-2.js |
| asUnknown | 5960 | 5 | — | 0110-giac-2.js |
| formUnknown | 5968 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5970 | 9 | — | 0110-giac-2.js |
| formVar | 5980 | 5 | — | 0110-giac-2.js |
| formValue | 5985 | 10 | — | 0110-giac-2.js |
| eqNames | 5996 | 4 | — | 0110-giac-2.js |
| countEq | 6000 | 1 | — | 0110-giac-2.js |
| formProblems | 6002 | 36 | — | 0110-giac-2.js |
| formMissing | 6039 | 9 | — | 0110-giac-2.js |
| openForm | 6049 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6172 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6234 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6258 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6308 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6312 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6347 | 7 | — | 0110-giac-2.js |
| showCellPos | 6354 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6359 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6387 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6397 | 1 | — | 0110-giac-2.js |
| buildEquations | 6398 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6432 | 2 | — | 0110-giac-2.js |
| removeEquation | 6434 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6445 | 6 | — | 0110-giac-2.js |
| eqSide | 6452 | 5 | — | 0110-giac-2.js |
| solveExpr | 6457 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6471 | 4 | — | 0110-giac-2.js |
| closeForm | 6475 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6487 | 4 | — | 0110-giac-2.js |
| focusBox | 6494 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6503 | 11 | — | 0110-giac-2.js |
| formEnter | 6517 | 17 | — | 0110-giac-2.js |
| formChanged | 6534 | 67 | — | 0110-giac-2.js |
| revealResult | 6605 | 14 | — | 0110-giac-2.js |
| formInsert | 6620 | 17 | — | 0110-giac-2.js |
| formCalculate | 6637 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6670 | 8 | — | 0110-giac-2.js |
| formRestore | 6678 | 8 | — | 0110-giac-2.js |
| formRemember | 6687 | 19 | — | 0110-giac-2.js |
| keepDraft | 6709 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6714 | 5 | — | 0110-giac-2.js |
| formStep | 6720 | 14 | — | 0110-giac-2.js |
| formClear | 6734 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6745 | 23 | — | 0110-giac-2.js |
| matrixCells | 6769 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6779 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6792 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6809 | 11 | — | 0110-giac-2.js |
| pasteValue | 6822 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6830 | 10 | — | 0110-giac-2.js |
| pastedValues | 6841 | 12 | — | 0110-giac-2.js |
| pasteText | 6855 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6861 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6928 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6937 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6966 | 27 | — | 0110-giac-2.js |
| parseBlock | 6993 | 17 | — | 0110-giac-2.js |
| formPaste | 7010 | 42 | — | 0110-giac-2.js |
| splitTop | 7054 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7065 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7108 | 8 | — | 0110-giac-2.js |
| hasX | 7122 | 1 | — | 0110-giac-2.js |
| r6 | 7123 | 1 | — | 0110-giac-2.js |
| eqVars | 7124 | 4 | — | 0110-giac-2.js |
| formGraphable | 7128 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7148 | 11 | — | 0110-giac-2.js |
| around | 7159 | 1 | — | 0110-giac-2.js |
| pairText | 7160 | 1 | — | 0110-giac-2.js |
| formGraph | 7161 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7245 | 11 | — | 0120-giac-3.js |
| plotSystem | 7257 | 15 | — | 0120-giac-3.js |
| matrixRows | 7283 | 15 | — | 0120-giac-3.js |
| graphRoute | 7298 | 32 | — | 0120-giac-3.js |
| graphOf | 7330 | 23 | — | 0120-giac-3.js |
| graphLabel | 7354 | 2 | — | 0120-giac-3.js |
| plottable | 7361 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7370 | 1 | — | 0120-giac-3.js |
| beforeClose | 7372 | 4 | — | 0120-giac-3.js |
| selectBox | 7378 | 17 | — | 0120-giac-3.js |
| firstPart | 7397 | 5 | — | 0120-giac-3.js |
| referenceParts | 7415 | 1 | — | 0120-giac-3.js |
| referenceText | 7416 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7417 | 1 | — | 0120-giac-3.js |
| lineRefs | 7419 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7420 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7442 | 16 | — | 0120-giac-3.js |
| rowValue | 7488 | 7 | — | 0120-giac-3.js |
| insertText | 7498 | 7 | — | 0120-giac-3.js |
| wrapValue | 7505 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7519 | 7 | — | 0120-giac-3.js |
| roundHowText | 7527 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7533 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7558 | 4 | — | 0120-giac-3.js |
| halfUlp | 7563 | 6 | — | 0120-giac-3.js |
| keptValue | 7576 | 7 | — | 0120-giac-3.js |
| applyUnc | 7585 | 10 | — | 0120-giac-3.js |
| settlePM | 7599 | 1 | — | 0120-giac-3.js |
| settleUnc | 7604 | 21 | — | 0120-giac-3.js |
| pmRight | 7643 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7644 | 1 | — | 0120-giac-3.js |
| lossKind | 7645 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7660 | 1 | — | 0120-giac-3.js |
| lossFound | 7663 | 17 | — | 0120-giac-3.js |
| settleLoss | 7682 | 31 | — | 0120-giac-3.js |
| lossPreview | 7715 | 6 | — | 0120-giac-3.js |
| decParts | 7723 | 6 | — | 0120-giac-3.js |
| sigDigits | 7730 | 1 | — | 0120-giac-3.js |
| roundSig | 7732 | 12 | — | 0120-giac-3.js |
| decAgree | 7745 | 7 | — | 0120-giac-3.js |
| curPrecision | 7753 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7757 | 1 | — | 0120-giac-3.js |
| ansBack | 7773 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7791 | 1 | — | 0120-giac-3.js |
| bigGet | 7797 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7800 | 1 | — | 0120-giac-3.js |
| bigTried | 7801 | 1 | — | 0120-giac-3.js |
| hpGet | 7802 | 1 | — | 0120-giac-3.js |
| selUnc | 7806 | 5 | — | 0120-giac-3.js |
| lineUsable | 7812 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7814 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7818 | 5 | — | 0120-giac-3.js |
| refApprox | 7824 | 12 | — | 0120-giac-3.js |
| refineRefs | 7840 | 31 | — | 0120-giac-3.js |
| askExact | 7877 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7884 | 10 | — | 0120-giac-3.js |
| knowSure | 7896 | 17 | — | 0120-giac-3.js |
| sureRefs | 7914 | 1 | — | 0120-giac-3.js |
| lineAgain | 7920 | 1 | — | 0120-giac-3.js |
| bigExact | 7921 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7963 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7975 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7981 | 4 | — | 0120-giac-3.js |
| insertResult | 7986 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8024 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8033 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8035 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8041 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8042 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8050 | 1 | — | 0120-giac-3.js |
| renderHistory | 8058 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8097 | 4 | — | 0120-giac-3.js |
| drawOlder | 8101 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8116 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8120 | 12 | — | 0120-giac-3.js |
| historyItem | 8133 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8196 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8222 | 16 | — | 0120-giac-3.js |
| oneItems | 8244 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8245 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8246 | 11 | — | 0120-giac-3.js |
| oneLines | 8257 | 14 | — | 0120-giac-3.js |
| edgeFade | 8273 | 6 | — | 0120-giac-3.js |
| fadeSel | 8283 | 1 | — | 0120-giac-3.js |
| fadesIn | 8284 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8297 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8306 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8332 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8383 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8384 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8392 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8426 | 92 | — | 0120-giac-3.js |
| functionOfX | 8521 | 8 | — | 0120-giac-3.js |
| outerParens | 8530 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8549 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8608 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8618 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8628 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8641 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8645 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8657 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8670 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8673 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8693 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8699 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8700 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8707 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8737 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8741 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8761 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8876 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8923 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9112 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9177 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9209 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9230 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10342 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10354 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10377 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10380 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10384 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10401 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10405 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10406 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10418 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10429 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10491 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10530 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10659 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10701 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10708 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10709 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10722 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10723 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10724 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10730 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10756 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10764 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10830 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10872 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10881 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10890 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10899 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10909 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10923 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10939 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10944 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10956 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10957 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10959 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10962 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10969 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10981 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10982 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10984 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10993 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11008 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11019 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11020 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11037 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11053 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11068 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11082 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11083 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11085 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11132 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11150 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11158 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11179 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11180 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11191 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11204 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11238 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11252 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11406 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11415 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11433 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11442 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11463 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11469 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11490 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11496 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11506 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11521 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11553 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11558 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11597 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11626 | 17 | — | 0150-a-line-of-the.js |
| panel | 11645 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11690 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11759 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11767 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11788 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11793 | 14 | — | 0160-examples.js |
| runStarter | 11807 | 6 | nextOpts | 0160-examples.js |
| useExample | 11957 | 5 | — | 0160-examples.js |
| openExamples | 11962 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11996 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12031 | 7 | — | 0170-catalogs.js |
| catName | 12075 | 1 | — | 0170-catalogs.js |
| openCatalog | 12194 | 73 | — | 0170-catalogs.js |
| catalogRow | 12267 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12301 | 11 | — | 0170-catalogs.js |
| useItem | 12312 | 5 | — | 0170-catalogs.js |
| unitText | 12354 | 5 | — | 0170-catalogs.js |
| loadSugData | 12359 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12366 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12394 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12410 | 15 | — | 0170-catalogs.js |
| unitsIn | 12427 | 14 | — | 0170-catalogs.js |
| unitNote | 12441 | 1 | — | 0170-catalogs.js |
| conversionChips | 12457 | 13 | — | 0170-catalogs.js |
| nameChips | 12472 | 40 | — | 0170-catalogs.js |
| unitCategory | 12513 | 4 | — | 0170-catalogs.js |
| showSuggest | 12517 | 11 | — | 0170-catalogs.js |
| applySuggest | 12529 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12550 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12592 | 62 | — | 0170-catalogs.js |
| argContext | 12659 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12677 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12713 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12741 | 1 | — | 0180-plot.js |
| topParts | 12743 | 12 | — | 0180-plot.js |
| topEquals | 12756 | 9 | — | 0180-plot.js |
| lineItems | 12768 | 28 | — | 0180-plot.js |
| equal2dKey | 12800 | 1 | — | 0180-plot.js |
| equal2dFor | 12801 | 9 | — | 0180-plot.js |
| plotItems | 12810 | 7 | — | 0180-plot.js |
| itemDefines | 12820 | 1 | — | 0180-plot.js |
| boxKind | 12834 | 1 | — | 0180-plot.js |
| tRange | 12836 | 1 | — | 0180-plot.js |
| sampleCurve | 12838 | 27 | — | 0180-plot.js |
| marchCells | 12867 | 48 | — | 0180-plot.js |
| gridAxis | 12915 | 1 | — | 0180-plot.js |
| computeImplicit | 12917 | 50 | — | 0180-plot.js |
| implicitWindow | 12968 | 8 | — | 0180-plot.js |
| shownExpr | 12979 | 1 | — | 0180-plot.js |
| setItems | 12980 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13021 | 1 | — | 0190-sliders.js |
| sliderLetters | 13023 | 13 | — | 0190-sliders.js |
| withSliders | 13037 | 4 | — | 0190-sliders.js |
| sliderOf | 13044 | 9 | — | 0190-sliders.js |
| sliderSet | 13053 | 5 | — | 0190-sliders.js |
| sliderValues | 13058 | 5 | — | 0190-sliders.js |
| sliderShown | 13063 | 1 | — | 0190-sliders.js |
| sliderBox | 13066 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13192 | 22 | — | 0190-sliders.js |
| sliderGif | 13216 | 39 | — | 0190-sliders.js |
| frameWithBand | 13256 | 12 | — | 0190-sliders.js |
| closedCurve | 13270 | 6 | — | 0190-sliders.js |
| selfCrossings | 13282 | 35 | — | 0190-sliders.js |
| crossesItself | 13317 | 38 | — | 0190-sliders.js |
| overlapShare | 13358 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13394 | 1 | — | 0190-sliders.js |
| curveValue | 13395 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13411 | 23 | — | 0190-sliders.js |
| computeCurves | 13434 | 12 | — | 0190-sliders.js |
| curvesBox | 13447 | 8 | — | 0190-sliders.js |
| drawCurves | 13455 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13475 | 10 | — | 0190-sliders.js |
| openPlot | 13485 | 204 | — | 0190-sliders.js |
| openPlotWith | 13697 | 30 | — | 0190-sliders.js |
| askEngine | 13733 | 4 | — | 0190-sliders.js |
| numValue | 13741 | 5 | — | 0190-sliders.js |
| exactText | 13747 | 4 | — | 0190-sliders.js |
| withoutC | 13754 | 8 | — | 0190-sliders.js |
| applyPending | 13763 | 45 | — | 0190-sliders.js |
| compute | 13808 | 98 | — | 0190-sliders.js |
| autoView | 13906 | 50 | — | 0190-sliders.js |
| ctlRoom | 13957 | 4 | — | 0190-sliders.js |
| withoutRoom | 13962 | 5 | — | 0190-sliders.js |
| gifRoom | 13968 | 5 | — | 0190-sliders.js |
| niceStep | 13973 | 6 | — | 0190-sliders.js |
| engineNum | 13980 | 3 | — | 0190-sliders.js |
| fmt | 13984 | 7 | — | 0190-sliders.js |
| gridValues | 13993 | 8 | — | 0190-sliders.js |
| viewOk | 14002 | 4 | — | 0190-sliders.js |
| draw | 14006 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14117 | 27 | — | 0190-sliders.js |
| shortValue | 14146 | 10 | — | 0190-sliders.js |
| zoom | 14156 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14187 | 134 | — | 0190-sliders.js |
| showPoint | 14321 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14347 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14395 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14396 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14401 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14417 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14421 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14422 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14437 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14466 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14476 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14497 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14549 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14553 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14554 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14560 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14571 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14582 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14593 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14618 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14633 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14654 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14661 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14668 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14687 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14707 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14720 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14747 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14749 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14754 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14767 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14775 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14777 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14796 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14819 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14825 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14833 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14852 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14883 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14895 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14908 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14910 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14915 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14921 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14922 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14924 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14925 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14932 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14950 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14977 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15045 | 62 | — | 0230-area.js |
| syncAreaBox | 15108 | 8 | — | 0230-area.js |
| setAreaOpen | 15118 | 11 | — | 0230-area.js |
| revToggled | 15131 | 11 | — | 0230-area.js |
| revFailed | 15150 | 6 | — | 0230-area.js |
| revLit | 15156 | 1 | — | 0230-area.js |
| revTo3d | 15157 | 25 | — | 0230-area.js |
| revHint | 15184 | 13 | — | 0230-area.js |
| revReady | 15199 | 7 | — | 0230-area.js |
| buildShapes | 15210 | 27 | — | 0230-area.js |
| buildShapes2d | 15237 | 1 | — | 0230-area.js |
| drawShape2d | 15240 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15251 | 23 | — | 0230-area.js |
| areaG | 15274 | 1 | — | 0230-area.js |
| areaTyped | 15278 | 1 | — | 0230-area.js |
| areaPairChanged | 15279 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15351 | 16 | — | 0230-area.js |
| findCrossings | 15371 | 34 | — | 0230-area.js |
| crossingsOver | 15408 | 12 | — | 0230-area.js |
| niceNumber | 15422 | 14 | — | 0230-area.js |
| short | 15436 | 1 | — | 0230-area.js |
| numberPart | 15438 | 4 | — | 0230-area.js |
| splitRoots | 15443 | 8 | — | 0230-area.js |
| computeArea | 15454 | 11 | — | 0230-area.js |
| areaKey | 15466 | 4 | — | 0230-area.js |
| showAreaMode | 15470 | 7 | — | 0230-area.js |
| setAreaMode | 15477 | 11 | — | 0230-area.js |
| revealArea | 15489 | 9 | — | 0230-area.js |
| computeAreaOnly | 15499 | 75 | — | 0230-area.js |
| seriesY | 15576 | 11 | — | 0230-area.js |
| drawArea | 15587 | 88 | — | 0230-area.js |
| fmtK | 15676 | 5 | — | 0230-area.js |
| revState | 15682 | 4 | — | 0230-area.js |
| revUndoable | 15686 | 12 | — | 0230-area.js |
| revRestore | 15698 | 7 | — | 0230-area.js |
| revOpen | 15706 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15725 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15726 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15728 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15733 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15745 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15748 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15762 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15796 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15803 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15811 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15831 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15841 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15845 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15900 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15902 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16040 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16067 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16148 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16292 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16324 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16337 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16353 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16354 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16356 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16368 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16381 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16388 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16392 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16403 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16609 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16626 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16792 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16810 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16813 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16837 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16857 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16864 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16889 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16902 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16968 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17082 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17117 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17130 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17160 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17182 | 1 | — | 0260-volume.js |
| shapeTo3d | 17184 | 7 | — | 0260-volume.js |
| buildVolume3d | 17191 | 143 | — | 0260-volume.js |
| volumeAuto | 17336 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17348 | 6 | — | 0260-volume.js |
| drawSphere | 17356 | 25 | — | 0260-volume.js |
| clearVolume | 17382 | 8 | — | 0260-volume.js |
| setVolumeShade | 17392 | 15 | — | 0260-volume.js |
| solidNow | 17415 | 7 | — | 0260-volume.js |
| showSolidValues | 17422 | 17 | — | 0260-volume.js |
| solidRefresh | 17440 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17445 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17452 | 30 | — | 0260-volume.js |
| volumeSetup | 17483 | 10 | — | 0260-volume.js |
| realRegion | 17503 | 10 | — | 0260-volume.js |
| findRealRegion | 17513 | 58 | — | 0260-volume.js |
| signChanges | 17572 | 9 | — | 0260-volume.js |
| polar | 17581 | 1 | — | 0260-volume.js |
| regionExpr | 17584 | 6 | — | 0260-volume.js |
| regionNumeric | 17592 | 10 | — | 0260-volume.js |
| regionDigits | 17603 | 1 | — | 0260-volume.js |
| regionExact | 17609 | 1 | — | 0260-volume.js |
| regionIntegral | 17612 | 9 | — | 0260-volume.js |
| aboutValue | 17622 | 1 | — | 0260-volume.js |
| computeVolume | 17625 | 32 | — | 0260-volume.js |
| encOffer | 17660 | 9 | — | 0260-volume.js |
| computeSurface | 17671 | 64 | — | 0260-volume.js |
| encD | 17758 | 1 | — | 0260-volume.js |
| encGrid | 17760 | 5 | — | 0260-volume.js |
| encParts | 17766 | 22 | — | 0260-volume.js |
| encEdge | 17790 | 14 | — | 0260-volume.js |
| nearSimples | 17805 | 12 | — | 0260-volume.js |
| nearSimple | 17817 | 1 | — | 0260-volume.js |
| shiftSq | 17819 | 1 | — | 0260-volume.js |
| encValues | 17821 | 1 | — | 0260-volume.js |
| encRound | 17823 | 39 | — | 0260-volume.js |
| encRect | 17864 | 33 | — | 0260-volume.js |
| encSum | 17899 | 28 | — | 0260-volume.js |
| encNumeric | 17929 | 6 | — | 0260-volume.js |
| encText | 17936 | 12 | — | 0260-volume.js |
| encExpr | 17950 | 13 | — | 0260-volume.js |
| encIntegral | 17965 | 20 | — | 0260-volume.js |
| encRegion | 17988 | 34 | — | 0260-volume.js |
| computeEnclosed | 18023 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18113 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18114 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18127 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18139 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18160 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18162 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18261 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18333 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18350 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18350 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18352 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18359 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18374 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18382 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18388 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18422 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18432 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18444 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18528 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18534 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18543 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18616 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18618 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18627 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18652 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18683 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18749 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18769 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18782 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18793 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18794 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18800 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18850 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18851 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18857 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18881 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18890 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18921 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18928 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18931 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18938 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18956 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18960 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18984 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18991 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18996 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18997 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19181 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19194 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19244 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19252 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19268 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19302 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19320 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19321 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19328 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19334 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19346 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19351 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19366 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19385 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19406 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19456 | 10 | — | 0290-3d-plot-1.js |
| labText | 19467 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19470 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19471 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19482 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19497 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19502 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19521 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19536 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19565 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19567 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19569 | 1 | — | 0290-3d-plot-1.js |
| digits | 19571 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19581 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19585 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19592 | 29 | — | 0290-3d-plot-1.js |
| digText | 19622 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19631 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19633 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19635 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19639 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19651 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19731 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19740 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19756 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19763 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19936 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19963 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19992 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20013 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20025 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20038 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20051 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20111 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20114 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20143 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20221 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20252 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20294 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20340 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20347 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20353 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20362 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20367 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20373 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20374 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20375 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20379 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20380 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20381 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20389 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20441 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20465 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20522 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20552 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20583 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20607 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20614 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20669 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20676 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20887 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20906 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20949 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20952 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20953 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20955 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20959 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20965 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21080 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21129 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21149 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21284 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21297 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21354 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21475 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21640 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21683 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21883 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21904 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21906 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21917 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21936 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21967 | 1 | — | 0310-3d-plot-3.js |
| pp | 21969 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21972 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21979 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21989 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21996 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22034 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22074 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22082 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22089 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22119 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22121 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22128 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22145 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22159 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22234 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22349 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22419 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22448 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22501 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22526 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22585 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22597 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22849 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22853 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23636 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23649 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23670 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23701 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23921 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23922 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23924 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23933 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23934 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23936 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23940 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23946 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23957 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23958 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23971 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24004 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24018 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24038 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24061 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24085 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24106 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24121 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24141 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24167 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24177 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24200 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24213 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24239 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24769 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24775 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24777 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24796 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24854 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24858 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24864 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24872 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24884 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25087 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25090 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25093 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25094 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25095 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25121 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25128 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25140 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25149 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25169 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25192 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25198 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25202 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25221 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25259 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25303 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25337 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25339 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25340 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25346 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25348 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25360 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25373 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25385 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25396 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25415 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25428 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25450 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25457 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25469 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25474 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25519 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25547 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25562 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25599 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25667 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25880 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25905 | 14 | — | 0380-user-definitions.js |
| noteNames | 25920 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25936 | 26 | — | 0380-user-definitions.js |
| renameDef | 25966 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25975 | 1 | — | 0380-user-definitions.js |
| openDefs | 25976 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26123 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26131 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26150 | 9 | — | 0390-exchange-rates.js |
| openRates | 26159 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26193 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26203 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26204 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26213 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26224 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26234 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26278 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26299 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26311 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26324 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26337 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26338 | 28 | — | 0400-history-search-selection.js |
| selKey | 26371 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26372 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26396 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26421 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26429 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26457 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26465 | 12 | — | 0400-history-search-selection.js |
| selMore | 26477 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26550 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26555 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26567 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26568 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26584 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26593 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26618 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26643 | 12 | — | 0410-memory-keys.js |
| showMemory | 26655 | 6 | — | 0410-memory-keys.js |
| memOp | 26667 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26684 | 3 | — | 0410-memory-keys.js |
| memAdd | 26687 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26737 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26754 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26764 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26770 | 5 | — | 0420-what-is-new.js |
| closeNews | 26777 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26778 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26823 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26846 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26847 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26850 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26861 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26863 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26892 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26902 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26907 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26916 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26966 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26968 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26984 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26993 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27002 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27020 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27042 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27060 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27069 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27086 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27089 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27095 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27104 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27114 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27125 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27149 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27170 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27171 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27185 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27191 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27197 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27212 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27316 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27323 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27351 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27357 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27366 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27373 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27382 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27387 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27392 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27393 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27394 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27403 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27408 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27419 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27426 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27450 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27453 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27470 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27501 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27508 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27511 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27514 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27518 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27529 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27548 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27767 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27785 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27787 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27795 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27798 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27807 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27814 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27821 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27849 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27850 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27854 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27866 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27880 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27942 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27975 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28064 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28077 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28110 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28173 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28175 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28211 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28228 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28244 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28257 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28271 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28332 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28342 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28352 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28455 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28530 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28580 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28653 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28693 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28698 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28704 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28762 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28769 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28771 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28791 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28792 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28793 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28795 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28798 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28799 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28845 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28860 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28864 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28870 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28876 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28922 | 1 | — | 0450-conversion.js |
| fuelFrom | 28923 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28926 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28945 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28947 | 5 | — | 0460-statistics-1.js |
| statNum | 28953 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28968 | 5 | — | 0460-statistics-1.js |
| statVal | 28977 | 4 | — | 0460-statistics-1.js |
| statPlain | 28989 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29000 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29012 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29024 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29037 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29044 | 4 | — | 0460-statistics-1.js |
| statMedian | 29054 | 1 | — | 0460-statistics-1.js |
| statSum | 29058 | 5 | — | 0460-statistics-1.js |
| statOne | 29064 | 17 | — | 0460-statistics-1.js |
| allSame | 29084 | 1 | — | 0460-statistics-1.js |
| statLine | 29087 | 17 | — | 0460-statistics-1.js |
| statR2 | 29106 | 10 | — | 0460-statistics-1.js |
| statModels | 29117 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29236 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29246 | 14 | — | 0460-statistics-1.js |
| slipKey | 29288 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29290 | 155 | — | 0460-statistics-1.js |
| importDecode | 29460 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29477 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29498 | 7 | — | 0460-statistics-1.js |
| importParse | 29506 | 33 | — | 0460-statistics-1.js |
| importFailText | 29539 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29550 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29565 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29640 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29664 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29670 | 2 | — | 0460-statistics-1.js |
| noteWord | 29674 | 1 | — | 0460-statistics-1.js |
| noteUses | 29676 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29690 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30366 | 9 | — | 0460-statistics-1.js |
| DISTS | 30376 | 7 | — | 0460-statistics-1.js |
| distCheck | 30385 | 7 | — | 0460-statistics-1.js |
| distPdf | 30393 | 14 | — | 0460-statistics-1.js |
| distMoments | 30428 | 7 | — | 0470-statistics-2.js |
| distRange | 30435 | 8 | — | 0470-statistics-2.js |
| distExpr | 30449 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30466 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30509 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30537 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30553 | 8 | — | 0470-statistics-2.js |
| tickNum | 30561 | 1 | — | 0470-statistics-2.js |
| binStep | 30565 | 10 | — | 0470-statistics-2.js |
| statPoly | 30576 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30597 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30599 | 1 | — | 0470-statistics-2.js |
| statsNow | 30605 | 1 | — | 0470-statistics-2.js |
| statsWith | 30612 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30624 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30647 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30661 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31399 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31784 | 1 | — | 0480-tools-1.js |
| toolMatches | 31785 | 6 | — | 0480-tools-1.js |
| toolTexts | 31796 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31809 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31818 | 4 | — | 0480-tools-1.js |
| toolMoment | 31827 | 1 | — | 0480-tools-1.js |
| toolCopy | 31828 | 1 | — | 0480-tools-1.js |
| toolKeep | 31829 | 1 | — | 0480-tools-1.js |
| toolMemo | 31831 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31832 | 1 | — | 0480-tools-1.js |
| itApi | 31833 | 8 | — | 0480-tools-1.js |
| loadCAD | 31842 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31848 | 4 | — | 0480-tools-1.js |
| cadApi | 31852 | 12 | — | 0480-tools-1.js |
| openCAD | 31864 | 4 | — | 0480-tools-1.js |
| pickCad | 31870 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31895 | 8 | — | 0480-tools-1.js |
| cadArrived | 31903 | 26 | — | 0480-tools-1.js |
| loadAR | 31930 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31933 | 4 | — | 0480-tools-1.js |
| arApi | 31939 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31946 | 3 | — | 0480-tools-1.js |
| loadTech | 31952 | 4 | — | 0480-tools-1.js |
| jsonOf | 31956 | 1 | — | 0480-tools-1.js |
| techApi | 31957 | 23 | — | 0480-tools-1.js |
| openTech | 31980 | 3 | — | 0480-tools-1.js |
| addToolLine | 31985 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31999 | 1 | — | 0480-tools-1.js |
| itKindOf | 32004 | 15 | — | 0480-tools-1.js |
| itWork | 32019 | 4 | — | 0480-tools-1.js |
| itPreview | 32024 | 8 | — | 0480-tools-1.js |
| itCommit | 32033 | 8 | — | 0480-tools-1.js |
| updateItBand | 32044 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32060 | 3 | — | 0480-tools-1.js |
| useTool | 32063 | 11 | — | 0480-tools-1.js |
| toolRow | 32074 | 5 | — | 0480-tools-1.js |
| openTools | 32079 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32145 | 2 | — | 0480-tools-1.js |
| PV | 32148 | 23 | — | 0480-tools-1.js |
| PHYS | 32173 | 144 | — | 0480-tools-1.js |
| sigDigits | 32318 | 8 | — | 0480-tools-1.js |
| sigRound | 32328 | 13 | — | 0480-tools-1.js |
| unitShow | 32342 | 1 | — | 0480-tools-1.js |
| supNum | 32343 | 1 | — | 0480-tools-1.js |
| unitDim | 32346 | 8 | — | 0480-tools-1.js |
| physValue | 32356 | 14 | — | 0480-tools-1.js |
| physParse | 32371 | 6 | — | 0480-tools-1.js |
| physSolve | 32378 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32419 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32620 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32621 | 1 | — | 0480-tools-1.js |
| prRng | 32624 | 5 | — | 0480-tools-1.js |
| prGcd | 32629 | 1 | — | 0480-tools-1.js |
| prQ | 32630 | 1 | — | 0480-tools-1.js |
| prQtext | 32631 | 1 | — | 0480-tools-1.js |
| prPoly | 32634 | 9 | — | 0480-tools-1.js |
| prMake | 32644 | 75 | — | 0480-tools-1.js |
| prSteps | 32720 | 1 | — | 0480-tools-1.js |
| prAsk | 32721 | 6 | — | 0480-tools-1.js |
| prAnswer | 32728 | 8 | — | 0480-tools-1.js |
| prParts | 32737 | 7 | — | 0480-tools-1.js |
| prJudge | 32745 | 23 | — | 0480-tools-1.js |
| prHint | 32769 | 11 | — | 0480-tools-1.js |
| prRedo | 32780 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32781 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32782 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32786 | 2 | — | 0480-tools-1.js |
| prIsIT | 32788 | 1 | — | 0480-tools-1.js |
| prSub | 32789 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32790 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32791 | 76 | — | 0480-tools-1.js |
| prAskIT | 32867 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32893 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32905 | 18 | — | 0480-tools-1.js |
| prHintIT | 32924 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32952 | 32 | — | 0480-tools-1.js |
| itGoName | 33100 | 6 | — | 0490-tools-2.js |
| itGo | 33106 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33111 | 23 | — | 0490-tools-2.js |
| openITIndex | 33134 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33148 | 13 | — | 0490-tools-2.js |
| prPrint | 33161 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33171 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33281 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33365 | 1 | — | 0490-tools-2.js |
| cardOf | 33374 | 1 | — | 0490-tools-2.js |
| levelName | 33375 | 1 | — | 0490-tools-2.js |
| openLearn | 33376 | 30 | — | 0490-tools-2.js |
| cardGraph | 33407 | 34 | — | 0490-tools-2.js |
| cardExample | 33445 | 18 | — | 0490-tools-2.js |
| cardSection | 33463 | 1 | — | 0490-tools-2.js |
| symLearned | 33480 | 1 | — | 0490-tools-2.js |
| symDictInto | 33481 | 26 | — | 0490-tools-2.js |
| symExample | 33511 | 7 | — | 0490-tools-2.js |
| symSlider | 33519 | 25 | — | 0490-tools-2.js |
| openSymCard | 33545 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33572 | 33 | — | 0490-tools-2.js |
| openCard | 33606 | 34 | — | 0490-tools-2.js |
| autoArgs | 33641 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33651 | 27 | — | 0490-tools-2.js |
| keyWhere | 33682 | 8 | — | 0490-tools-2.js |
| howShown | 33690 | 1 | — | 0490-tools-2.js |
| howGo | 33691 | 1 | — | 0490-tools-2.js |
| howRow | 33692 | 9 | — | 0490-tools-2.js |
| cardForLine | 33702 | 24 | — | 0490-tools-2.js |
| cardKeys | 33727 | 1 | — | 0490-tools-2.js |
| cardHow | 33732 | 7 | — | 0490-tools-2.js |
| lsE | 33740 | 1 | — | 0490-tools-2.js |
| lsS | 33741 | 1 | — | 0490-tools-2.js |
| lessonFill | 33752 | 10 | — | 0490-tools-2.js |
| prHow | 33763 | 1 | — | 0490-tools-2.js |
| unitSheet | 33766 | 10 | — | 0490-tools-2.js |
| newestLine | 33779 | 1 | — | 0490-tools-2.js |
| openToolId | 33780 | 1 | — | 0490-tools-2.js |
| open3dTry | 33781 | 7 | — | 0490-tools-2.js |
| needLine | 33788 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33789 | 36 | — | 0490-tools-2.js |
| openAppCard | 33825 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33844 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33849 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33857 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33869 | 8 | — | 0500-lists.js |
| openLists | 33877 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33887 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33953 | 2 | — | 0510-result-actions.js |
| copyActs | 33955 | 1 | — | 0510-result-actions.js |
| valueSheet | 33956 | 6 | — | 0510-result-actions.js |
| resultSheet | 33970 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33983 | 7 | — | 0510-result-actions.js |
| keepResult | 33997 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34170 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34375 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34412 | 10 | — | 0520-settings.js |
| fitBar | 34428 | 8 | — | 0520-settings.js |
| fitEntry | 34446 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34462 | 10 | — | 0520-settings.js |
| precisionSheet | 34473 | 14 | — | 0520-settings.js |
| cycle | 34487 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34513 | 5 | — | 0530-about.js |
| shareApp | 34519 | 6 | — | 0530-about.js |
| sendFeedback | 34527 | 9 | — | 0530-about.js |
| openAbout | 34536 | 51 | — | 0530-about.js |
| loadLicenses | 34588 | 10 | — | 0530-about.js |
| openLicenses | 34598 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34628 | 1 | — | 0540-pro.js |
| proPrompt | 34634 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34671 | 5 | — | 0540-pro.js |
| openTerms | 34679 | 1 | — | 0540-pro.js |
| cautionLine | 34685 | 4 | — | 0540-pro.js |
| joinSentences | 34690 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34695 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34707 | 1 | — | 0540-pro.js |
| PRO_LINE | 34709 | 24 | — | 0540-pro.js |
| PRO_INFO | 34734 | 32 | — | 0540-pro.js |
| proFeatures | 34770 | 7 | — | 0540-pro.js |
| proIco | 34800 | 6 | — | 0540-pro.js |
| freeFeatures | 34807 | 6 | — | 0540-pro.js |
| openPro | 34813 | 7 | — | 0540-pro.js |
| proStrip | 34824 | 18 | — | 0540-pro.js |
| fillPro | 34842 | 78 | — | 0540-pro.js |
| buyPro | 34920 | 4 | — | 0540-pro.js |
| restorePro | 34924 | 5 | — | 0540-pro.js |
| proChanged | 34930 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34946 | 30 | — | 0550-export.js |
| plainNumber | 34981 | 4 | — | 0550-export.js |
| clearHistImport | 34993 | 4 | histImport | 0550-export.js |
| importHistory | 34997 | 6 | histImport | 0550-export.js |
| csvContext | 35018 | 6 | — | 0550-export.js |
| readContext | 35024 | 13 | — | 0550-export.js |
| mapSnapshot | 35037 | 1 | — | 0550-export.js |
| fitFormOk | 35042 | 1 | — | 0550-export.js |
| histArith | 35048 | 28 | — | 0550-export.js |
| histValueOk | 35076 | 1 | — | 0550-export.js |
| histDec | 35084 | 1 | — | 0550-export.js |
| histKindCell | 35092 | 1 | — | 0550-export.js |
| histValueCell | 35099 | 1 | — | 0550-export.js |
| histSolFits | 35102 | 9 | — | 0550-export.js |
| histValueFits | 35114 | 21 | — | 0550-export.js |
| histToolFromFile | 35139 | 15 | — | 0550-export.js |
| histKeyExpr | 35155 | 1 | — | 0550-export.js |
| histFromComma | 35157 | 7 | — | 0550-export.js |
| histFromFile | 35168 | 6 | — | 0550-export.js |
| histExprFromFile | 35177 | 4 | — | 0550-export.js |
| histMinute | 35183 | 1 | — | 0550-export.js |
| histFileSame | 35196 | 23 | — | 0550-export.js |
| histAnswerKey | 35222 | 6 | — | 0550-export.js |
| histSameLine | 35231 | 2 | — | 0550-export.js |
| renumberRead | 35237 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35252 | 6 | — | 0550-export.js |
| parseHistoryFile | 35259 | 91 | — | 0550-export.js |
| histCsvKey | 35375 | 1 | — | 0550-export.js |
| readHistoryFile | 35384 | 85 | histPinned | 0550-export.js |
| historyFileText | 35473 | 1 | — | 0550-export.js |
| exportHistory | 35476 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35507 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35512 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35520 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35530 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35536 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35545 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35563 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35593 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35616 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35623 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35658 | 7 | — | 0570-back-pause.js |
| resetKeys | 35669 | 5 | — | 0570-back-pause.js |
| resetSheet | 35674 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35699 | 12 | — | 0570-back-pause.js |
| undoReady | 35713 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35717 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35719 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35722 | 7 | — | 0570-back-pause.js |
| resetAll | 35729 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35759 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35768 | 23 | — | 0570-back-pause.js |
| defsOf | 35791 | 1 | — | 0570-back-pause.js |
| namesGone | 35793 | 10 | — | 0570-back-pause.js |
| putBackLater | 35806 | 7 | — | 0570-back-pause.js |
| lostSheet | 35815 | 10 | — | 0570-back-pause.js |
| resetUndo | 35825 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35886 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35895 | 4 | — | 0570-back-pause.js |
| plainObj | 35899 | 1 | — | 0570-back-pause.js |
| keptInner | 35901 | 1 | — | 0570-back-pause.js |
| nameOk | 35903 | 1 | — | 0570-back-pause.js |
| textOk | 35904 | 1 | — | 0570-back-pause.js |
| defVarOk | 35905 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35906 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35909 | 2 | — | 0570-back-pause.js |
| backupValue | 35912 | 56 | — | 0570-back-pause.js |
| backupCheck | 35971 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36020 | 4 | — | 0570-back-pause.js |
| utf8Size | 36045 | 10 | — | 0570-back-pause.js |
| megabytes | 36055 | 1 | — | 0570-back-pause.js |
| groupedInt | 36056 | 1 | — | 0570-back-pause.js |
| backupOver | 36058 | 35 | — | 0570-back-pause.js |
| backupData | 36094 | 24 | — | 0570-back-pause.js |
| backupExport | 36118 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36155 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36169 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36187 | 13 | — | 0570-back-pause.js |
| backupArrived | 36201 | 7 | — | 0570-back-pause.js |
| backupSheet | 36209 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36239 | 1 | — | 0570-back-pause.js |
| defineEach | 36241 | 12 | — | 0570-back-pause.js |
| backupApply | 36253 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36304 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36305 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36338 | 3 | — | 0580-boot.js |
| activeSkin | 36341 | 1 | — | 0580-boot.js |
| skinFace | 36343 | 6 | — | 0580-boot.js |
| openSettingAt | 36350 | 8 | — | 0580-boot.js |
| openThemes | 36359 | 5 | — | 0580-boot.js |
| closeSkinTip | 36369 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36370 | 21 | skinTip | 0580-boot.js |
| tellBars | 36394 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36404 | 7 | — | 0580-boot.js |
| addKeyHint | 36412 | 4 | — | 0580-boot.js |
| syncKeyHints | 36416 | 6 | — | 0580-boot.js |
| fitKeyHints | 36424 | 13 | — | 0580-boot.js |
| applyTheme | 36438 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36469 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36493 | 20 | — | 0580-boot.js |
| chooseLanguage | 36516 | 5 | — | 0580-boot.js |
| langAutoLabel | 36522 | 5 | — | 0580-boot.js |
| langAutoNote | 36527 | 1 | — | 0580-boot.js |
| setLanguage | 36528 | 25 | — | 0580-boot.js |
| boot | 36577 | 28 | — | 0580-boot.js |
| startupMark | 36610 | 8 | — | 0580-boot.js |
| startEngine | 36618 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
