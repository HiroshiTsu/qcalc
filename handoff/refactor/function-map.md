# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,668、ページの関数の一番上の関数 1,623、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22775 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30662 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29693 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24162 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5041 | 262 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22519 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25598 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27559 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13396 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34185 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16329 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24814 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21605 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32434 | 189 | tools | 0480-tools-1.js |
| openWhole | 8780 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18923 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31400 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20598 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19689 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16552 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21397 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29293 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11131 | 154 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32176 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16072 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17115 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25951 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4517 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15824 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14099 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11294 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1728 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2720 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27793 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1594 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10510 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1735 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2225 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2461 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26121 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7909 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2685 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26249 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29566 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1732 | 47 | 2 | keepLine, releaseKept |
| histSel | 1710 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1737 | 7 | 2 | liveCell, liveCellOff |
| page | 2019 | 7 | 2 | setPage, settingsChanged |
| sugData | 12217 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1712 | 5 | 2 | memAdd, memOp |
| backupTip | 36296 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1710 | 4 | 2 | closeNews, showNews |
| fromBand | 1738 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5007 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5007 | 3 | 2 | commit, commitWork |
| skinTip | 36361 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1710 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1737 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1808 | 2 | 2 | autoFold, foldKeys |
| refitT | 781 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 862 | 1 | 2 | openSettings, saveSettings |
| livePending | 1736 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5007 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11671 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12217 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35006 | 1 | 2 | clearHistImport, importHistory |
| S | 830 | 81 | 1 | openSettings |
| NF | 901 | 44 | 1 | applyNumFmt |
| commaMode | 901 | 34 | 1 | applyNumFmt |
| engineReady | 3294 | 11 | 1 | startEngine |
| ansNos | 1611 | 9 | 1 | setAnsNos |
| PRO | 1160 | 6 | 1 | proChanged |
| keysFolded | 2269 | 6 | 1 | foldKeys |
| dualKeys | 2225 | 5 | 1 | applyDualKeys |
| histTouching | 1751 | 4 | 1 | histTouchEnd |
| rpnKeys | 2178 | 4 | 1 | buildKeypad |
| digitsSeen | 26997 | 4 | 1 | digitsMark |
| histReveal | 1741 | 3 | 1 | revealHistLine |
| pinch | 1868 | 3 | 1 | bindPinch |
| engineName | 34519 | 3 | 1 | startEngine |
| toastTimer | 350 | 2 | 1 | toast |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1736 | 2 | 1 | showPreview |
| progEl | 2397 | 2 | 1 | progBand |
| previewTimer | 3294 | 2 | 1 | exprChanged |
| busyTimer | 5007 | 2 | 1 | commitWork |
| flashTimer | 5324 | 2 | 1 | flashRecorded |
| heldTimer | 381 | 1 | 1 | heldNote |
| fitScales | 781 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 335 | 1 | — | 0020-helpers.js |
| trf | 338 | 1 | — | 0020-helpers.js |
| debounce | 343 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| own | 348 | 1 | — | 0020-helpers.js |
| toast | 353 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 382 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 387 | 4 | — | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 759 | 1 | — | 0040-settings.js |
| clampText | 760 | 1 | — | 0040-settings.js |
| textFactor | 761 | 1 | — | 0040-settings.js |
| textScale | 762 | 1 | — | 0040-settings.js |
| histScale | 763 | 1 | — | 0040-settings.js |
| wrapMode | 771 | 1 | — | 0040-settings.js |
| wrapChars | 772 | 1 | — | 0040-settings.js |
| applyWrap | 773 | 5 | — | 0040-settings.js |
| applyTextSize | 782 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 798 | 5 | refitT | 0040-settings.js |
| setTextFactor | 805 | 8 | — | 0040-settings.js |
| saveSettings | 863 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 883 | 4 | — | 0050-number-format.js |
| localeFormat | 890 | 11 | — | 0050-number-format.js |
| groupLike | 908 | 14 | — | 0050-number-format.js |
| applyNumFmt | 923 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 955 | 14 | — | 0050-number-format.js |
| isDigit | 969 | 1 | — | 0050-number-format.js |
| ungroupDots | 975 | 5 | — | 0050-number-format.js |
| toInternal | 980 | 10 | — | 0050-number-format.js |
| basedPoint | 991 | 1 | — | 0050-number-format.js |
| toDisplay | 994 | 1 | — | 0050-number-format.js |
| answerDisplay | 996 | 1 | — | 0050-number-format.js |
| withSigns | 997 | 9 | — | 0050-number-format.js |
| mathSource | 1023 | 13 | — | 0050-number-format.js |
| commaMath | 1037 | 17 | — | 0050-number-format.js |
| decSign | 1055 | 1 | — | 0050-number-format.js |
| digitSpaces | 1067 | 23 | — | 0050-number-format.js |
| groupedRun | 1093 | 11 | — | 0050-number-format.js |
| barsProblem | 1107 | 5 | — | 0050-number-format.js |
| formatProblem | 1113 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1161 | 8 | — | 0060-pro.js |
| proOffered | 1169 | 1 | — | 0060-pro.js |
| hasPro | 1170 | 1 | — | 0060-pro.js |
| proGate | 1241 | 6 | — | 0060-pro.js |
| maxPrecision | 1247 | 1 | — | 0060-pro.js |
| try3dLeft | 1257 | 4 | — | 0060-pro.js |
| can3d | 1261 | 1 | — | 0060-pro.js |
| may3d | 1263 | 1 | — | 0060-pro.js |
| open3dOk | 1265 | 6 | — | 0060-pro.js |
| startTry3d | 1271 | 6 | — | 0060-pro.js |
| endTry3d | 1278 | 7 | — | 0060-pro.js |
| showTry3d | 1285 | 1 | — | 0060-pro.js |
| trycadLeft | 1290 | 1 | — | 0060-pro.js |
| trycadMark | 1294 | 1 | — | 0060-pro.js |
| trycadWasOn | 1295 | 1 | — | 0060-pro.js |
| cadOk | 1296 | 12 | — | 0060-pro.js |
| endTrycad | 1308 | 6 | — | 0060-pro.js |
| left3d | 1316 | 6 | — | 0060-pro.js |
| reviewApi | 1346 | 4 | — | 0060-pro.js |
| reviewRec | 1350 | 1 | — | 0060-pro.js |
| installTime | 1358 | 6 | — | 0060-pro.js |
| reviewWhy | 1365 | 22 | — | 0060-pro.js |
| reviewMoment | 1388 | 6 | — | 0060-pro.js |
| askReview | 1394 | 6 | — | 0060-pro.js |
| reviewNote | 1400 | 1 | — | 0060-pro.js |
| noteUse | 1406 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1411 | 9 | — | 0060-pro.js |
| reviewDone | 1421 | 7 | — | 0060-pro.js |
| decimalsOnly | 1435 | 1 | — | 0060-pro.js |
| optsFor | 1436 | 4 | — | 0060-pro.js |
| addNotes | 1443 | 4 | — | 0060-pro.js |
| exactBeside | 1450 | 4 | — | 0060-pro.js |
| plainerForms | 1454 | 17 | — | 0060-pro.js |
| engineOpts | 1471 | 7 | — | 0060-pro.js |
| timeLimit | 1501 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1519 | 14 | — | 0070-history.js |
| histLineCheck | 1559 | 16 | — | 0070-history.js |
| validAnsNo | 1575 | 1 | — | 0070-history.js |
| histNoOf | 1593 | 1 | — | 0070-history.js |
| numberLines | 1596 | 6 | histNo | 0070-history.js |
| ansSkip | 1610 | 1 | — | 0070-history.js |
| setAnsNos | 1619 | 4 | ansNos | 0070-history.js |
| ansOf | 1625 | 13 | — | 0070-history.js |
| ansFollowHistory | 1640 | 13 | — | 0070-history.js |
| ansNowIndex | 1654 | 6 | — | 0070-history.js |
| ansNowAt | 1661 | 6 | — | 0070-history.js |
| toAsk | 1682 | 1 | — | 0070-history.js |
| askUses | 1683 | 16 | — | 0070-history.js |
| saveHistoryNow | 1700 | 1 | — | 0070-history.js |
| trimHistory | 1703 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1762 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1768 | 1 | — | 0080-elements-1.js |
| histUser | 1769 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1770 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1796 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1811 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1822 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1844 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1850 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1869 | 1 | — | 0080-elements-1.js |
| pinchApply | 1872 | 9 | — | 0080-elements-1.js |
| freezeLong | 1885 | 9 | — | 0080-elements-1.js |
| thawLong | 1894 | 1 | — | 0080-elements-1.js |
| bindPinch | 1895 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2005 | 1 | — | 0080-elements-1.js |
| makeKey | 2044 | 44 | — | 0080-elements-1.js |
| bindPress | 2091 | 26 | — | 0080-elements-1.js |
| openVarPop | 2120 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2134 | 1 | — | 0080-elements-1.js |
| symPage | 2138 | 23 | — | 0080-elements-1.js |
| symFields | 2162 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2179 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2227 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2250 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2251 | 12 | — | 0080-elements-1.js |
| foldKeys | 2270 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2286 | 35 | — | 0080-elements-1.js |
| setPage | 2321 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2334 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2347 | 9 | — | 0080-elements-1.js |
| progOn | 2367 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2368 | 4 | — | 0080-elements-1.js |
| progType | 2373 | 7 | — | 0080-elements-1.js |
| progInt | 2381 | 5 | — | 0080-elements-1.js |
| progParts | 2386 | 11 | — | 0080-elements-1.js |
| progBand | 2398 | 10 | progEl | 0080-elements-1.js |
| progSave | 2408 | 1 | — | 0080-elements-1.js |
| rpnClean | 2424 | 10 | — | 0080-elements-1.js |
| rpnItem | 2435 | 8 | — | 0080-elements-1.js |
| rpnLine | 2444 | 1 | — | 0080-elements-1.js |
| rpnFill | 2446 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2453 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2460 | 1 | — | 0080-elements-1.js |
| rpnSave | 2462 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2463 | 1 | — | 0080-elements-1.js |
| rpnKey | 2467 | 7 | — | 0080-elements-1.js |
| rpnArg | 2477 | 14 | — | 0080-elements-1.js |
| rpnWork | 2494 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2504 | 1 | — | 0080-elements-1.js |
| rpnTake | 2505 | 15 | — | 0080-elements-1.js |
| rpnOp | 2520 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2545 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2556 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2567 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2573 | 7 | — | 0080-elements-1.js |
| rpnShown | 2584 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2597 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2628 | 6 | — | 0080-elements-1.js |
| progRefresh | 2635 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2640 | 37 | — | 0080-elements-1.js |
| offerUndo | 2686 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2691 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2709 | 8 | — | 0080-elements-1.js |
| tgt | 2721 | 1 | — | 0080-elements-1.js |
| targetChanged | 2722 | 1 | — | 0080-elements-1.js |
| boxSelected | 2724 | 1 | — | 0080-elements-1.js |
| insert | 2725 | 32 | — | 0080-elements-1.js |
| naturalKey | 2762 | 17 | — | 0080-elements-1.js |
| naturalMove | 2781 | 11 | — | 0080-elements-1.js |
| mlOn | 2799 | 1 | — | 0080-elements-1.js |
| mlSetup | 2810 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2839 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2841 | 1 | — | 0080-elements-1.js |
| mlFromField | 2844 | 12 | — | 0080-elements-1.js |
| mlChanged | 2857 | 12 | — | 0080-elements-1.js |
| mlWords | 2870 | 5 | — | 0080-elements-1.js |
| mlTeX | 2880 | 15 | — | 0080-elements-1.js |
| mlInsert | 2896 | 11 | — | 0080-elements-1.js |
| mlAction | 2908 | 9 | — | 0080-elements-1.js |
| action | 2917 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3007 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3125 | 14 | — | 0080-elements-1.js |
| autosize | 3139 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3161 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3168 | 15 | — | 0080-elements-1.js |
| revealX | 3183 | 15 | — | 0080-elements-1.js |
| focusExpr | 3198 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3216 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3249 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3267 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3278 | 6 | — | 0090-elements-2.js |
| normalizeField | 3284 | 7 | — | 0090-elements-2.js |
| noteField | 3301 | 9 | — | 0090-elements-2.js |
| stepField | 3310 | 13 | — | 0090-elements-2.js |
| syncTyping | 3325 | 1 | — | 0090-elements-2.js |
| exprChanged | 3326 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3347 | 1 | — | 0090-elements-2.js |
| asRead | 3348 | 1 | — | 0090-elements-2.js |
| treeProblem | 3350 | 16 | — | 0090-elements-2.js |
| isOpen | 3367 | 1 | — | 0090-elements-2.js |
| updateMathView | 3371 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3401 | 8 | — | 0090-elements-2.js |
| mathMarks | 3412 | 9 | — | 0090-elements-2.js |
| naturalSource | 3424 | 8 | — | 0090-elements-2.js |
| revealAt | 3432 | 10 | — | 0090-elements-2.js |
| revealIn | 3443 | 5 | — | 0090-elements-2.js |
| inputNotes | 3480 | 74 | — | 0090-elements-2.js |
| withNotes | 3556 | 10 | — | 0090-elements-2.js |
| previewFor | 3568 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3593 | 9 | — | 0090-elements-2.js |
| previewRefs | 3605 | 9 | — | 0090-elements-2.js |
| runPreview | 3614 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3651 | 16 | — | 0090-elements-2.js |
| shownText | 3668 | 6 | — | 0090-elements-2.js |
| displayResult | 3674 | 6 | — | 0090-elements-2.js |
| copyResultText | 3682 | 5 | — | 0090-elements-2.js |
| latexOf | 3690 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3724 | 20 | — | 0090-elements-2.js |
| ungroupText | 3746 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3752 | 4 | — | 0090-elements-2.js |
| resultText | 3756 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3767 | 40 | — | 0090-elements-2.js |
| supText | 3820 | 1 | — | 0090-elements-2.js |
| topApprox | 3822 | 13 | — | 0090-elements-2.js |
| resultLines | 3836 | 7 | — | 0090-elements-2.js |
| hasUnits | 3844 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3850 | 7 | — | 0090-elements-2.js |
| numberNodes | 3860 | 41 | — | 0090-elements-2.js |
| plainInto | 3902 | 14 | — | 0090-elements-2.js |
| groupText | 3922 | 14 | — | 0090-elements-2.js |
| mathWords | 3940 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4004 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4035 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4072 | 7 | — | 0090-elements-2.js |
| showResult | 4079 | 20 | — | 0090-elements-2.js |
| showReply | 4099 | 1 | — | 0090-elements-2.js |
| fitLines | 4102 | 33 | — | 0090-elements-2.js |
| isMathWord | 4138 | 1 | — | 0090-elements-2.js |
| mathResult | 4141 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4281 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4282 | 6 | — | 0090-elements-2.js |
| localMessage | 4288 | 13 | — | 0090-elements-2.js |
| sayable | 4309 | 1 | — | 0090-elements-2.js |
| POLE | 4310 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4311 | 1 | — | 0090-elements-2.js |
| typedCall | 4313 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4317 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4328 | 1 | — | 0100-giac-1.js |
| casKind | 4332 | 4 | — | 0100-giac-1.js |
| lateReply | 4336 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4338 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4349 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4350 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4360 | 7 | — | 0100-giac-1.js |
| casHint | 4368 | 13 | — | 0100-giac-1.js |
| casLoad | 4384 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4388 | 9 | — | 0100-giac-1.js |
| casFailText | 4399 | 1 | — | 0100-giac-1.js |
| casPlain | 4406 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4407 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4412 | 6 | — | 0100-giac-1.js |
| casChecks | 4421 | 1 | — | 0100-giac-1.js |
| casSame | 4422 | 1 | — | 0100-giac-1.js |
| casClose | 4422 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4423 | 1 | — | 0100-giac-1.js |
| casCheck | 4423 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4430 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4460 | 21 | — | 0100-giac-1.js |
| casAngled | 4486 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4492 | 12 | — | 0100-giac-1.js |
| casSigned | 4507 | 9 | — | 0100-giac-1.js |
| casTry | 4517 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4663 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4686 | 64 | — | 0100-giac-1.js |
| whyNone | 4751 | 6 | — | 0100-giac-1.js |
| topArgs | 4758 | 10 | — | 0100-giac-1.js |
| orderNote | 4770 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4773 | 1 | — | 0100-giac-1.js |
| engineForm | 4774 | 1 | — | 0100-giac-1.js |
| exactAgain | 4785 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4796 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4834 | 15 | — | 0100-giac-1.js |
| quantityName | 4849 | 1 | — | 0100-giac-1.js |
| dimText | 4851 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4863 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4868 | 25 | — | 0100-giac-1.js |
| showPreview | 4901 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4913 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4914 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4915 | 36 | — | 0100-giac-1.js |
| inchHint | 4954 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4965 | 1 | — | 0100-giac-1.js |
| symbolNote | 4968 | 20 | — | 0100-giac-1.js |
| inchNote | 4988 | 11 | — | 0100-giac-1.js |
| cutMessage | 5000 | 6 | — | 0100-giac-1.js |
| commit | 5022 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5038 | 3 | — | 0100-giac-1.js |
| commitWork | 5041 | 262 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5318 | 1 | — | 0100-giac-1.js |
| keptStale | 5319 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5321 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5325 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5332 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5378 | 19 | — | 0100-giac-1.js |
| releaseKept | 5399 | 31 | kept | 0100-giac-1.js |
| keptCut | 5436 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5487 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5511 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5521 | 16 | — | 0100-giac-1.js |
| definitionMade | 5537 | 24 | — | 0100-giac-1.js |
| setInput | 5561 | 11 | — | 0100-giac-1.js |
| hasAns | 5578 | 1 | — | 0110-giac-2.js |
| ansResolved | 5579 | 14 | — | 0110-giac-2.js |
| ansAgain | 5598 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5622 | 7 | — | 0110-giac-2.js |
| announce | 5654 | 7 | — | 0110-giac-2.js |
| formBoxes | 5687 | 1 | — | 0110-giac-2.js |
| cfRow | 5689 | 1 | — | 0110-giac-2.js |
| cfCol | 5690 | 1 | — | 0110-giac-2.js |
| cfOp | 5691 | 1 | — | 0110-giac-2.js |
| cfBig | 5692 | 1 | — | 0110-giac-2.js |
| cfT | 5693 | 1 | — | 0110-giac-2.js |
| cfLbl | 5694 | 1 | — | 0110-giac-2.js |
| textWidth | 5794 | 1 | — | 0110-giac-2.js |
| cfTeX | 5796 | 1 | — | 0110-giac-2.js |
| renderTeX | 5797 | 4 | — | 0110-giac-2.js |
| scanBox | 5805 | 11 | — | 0110-giac-2.js |
| boxText | 5817 | 5 | — | 0110-giac-2.js |
| isName | 5822 | 1 | — | 0110-giac-2.js |
| asUnknown | 5825 | 5 | — | 0110-giac-2.js |
| formUnknown | 5833 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5835 | 9 | — | 0110-giac-2.js |
| formVar | 5845 | 5 | — | 0110-giac-2.js |
| formValue | 5850 | 10 | — | 0110-giac-2.js |
| eqNames | 5861 | 4 | — | 0110-giac-2.js |
| countEq | 5865 | 1 | — | 0110-giac-2.js |
| formProblems | 5867 | 36 | — | 0110-giac-2.js |
| formMissing | 5904 | 9 | — | 0110-giac-2.js |
| openForm | 5914 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6037 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6099 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6123 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6173 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6177 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6212 | 7 | — | 0110-giac-2.js |
| showCellPos | 6219 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6224 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6252 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6262 | 1 | — | 0110-giac-2.js |
| buildEquations | 6263 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6297 | 2 | — | 0110-giac-2.js |
| removeEquation | 6299 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6310 | 6 | — | 0110-giac-2.js |
| eqSide | 6317 | 5 | — | 0110-giac-2.js |
| solveExpr | 6322 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6336 | 4 | — | 0110-giac-2.js |
| closeForm | 6340 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6352 | 4 | — | 0110-giac-2.js |
| focusBox | 6359 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6368 | 11 | — | 0110-giac-2.js |
| formEnter | 6382 | 17 | — | 0110-giac-2.js |
| formChanged | 6399 | 68 | — | 0110-giac-2.js |
| revealResult | 6471 | 14 | — | 0110-giac-2.js |
| formInsert | 6486 | 17 | — | 0110-giac-2.js |
| formCalculate | 6503 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6536 | 8 | — | 0110-giac-2.js |
| formRestore | 6544 | 8 | — | 0110-giac-2.js |
| formRemember | 6553 | 19 | — | 0110-giac-2.js |
| keepDraft | 6575 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6580 | 5 | — | 0110-giac-2.js |
| formStep | 6586 | 14 | — | 0110-giac-2.js |
| formClear | 6600 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6611 | 23 | — | 0110-giac-2.js |
| matrixCells | 6635 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6645 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6658 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6675 | 11 | — | 0110-giac-2.js |
| pasteValue | 6688 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6696 | 10 | — | 0110-giac-2.js |
| pastedValues | 6707 | 12 | — | 0110-giac-2.js |
| pasteText | 6721 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6727 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6794 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6803 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6832 | 27 | — | 0110-giac-2.js |
| parseBlock | 6859 | 17 | — | 0110-giac-2.js |
| formPaste | 6876 | 42 | — | 0110-giac-2.js |
| splitTop | 6920 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6931 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6974 | 9 | — | 0110-giac-2.js |
| hasX | 6989 | 1 | — | 0110-giac-2.js |
| r6 | 6990 | 1 | — | 0110-giac-2.js |
| eqVars | 6991 | 4 | — | 0110-giac-2.js |
| formGraphable | 6995 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7015 | 12 | — | 0110-giac-2.js |
| around | 7027 | 1 | — | 0110-giac-2.js |
| pairText | 7028 | 1 | — | 0110-giac-2.js |
| formGraph | 7029 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7113 | 11 | — | 0120-giac-3.js |
| plotSystem | 7125 | 15 | — | 0120-giac-3.js |
| matrixRows | 7151 | 15 | — | 0120-giac-3.js |
| graphRoute | 7166 | 39 | — | 0120-giac-3.js |
| graphOf | 7205 | 23 | — | 0120-giac-3.js |
| graphLabel | 7229 | 2 | — | 0120-giac-3.js |
| plottable | 7236 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7245 | 1 | — | 0120-giac-3.js |
| beforeClose | 7247 | 4 | — | 0120-giac-3.js |
| selectBox | 7253 | 17 | — | 0120-giac-3.js |
| firstPart | 7272 | 1 | — | 0120-giac-3.js |
| referenceParts | 7286 | 1 | — | 0120-giac-3.js |
| referenceText | 7287 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7288 | 1 | — | 0120-giac-3.js |
| lineRefs | 7290 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7291 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7318 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7325 | 20 | — | 0120-giac-3.js |
| putAns | 7348 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7359 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7361 | 1 | — | 0120-giac-3.js |
| rowValue | 7392 | 8 | — | 0120-giac-3.js |
| insertText | 7403 | 1 | — | 0120-giac-3.js |
| wrapValue | 7404 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7407 | 7 | — | 0120-giac-3.js |
| roundHowText | 7415 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7421 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7427 | 1 | — | 0120-giac-3.js |
| sureZeros | 7432 | 5 | — | 0120-giac-3.js |
| farFrom | 7438 | 8 | — | 0120-giac-3.js |
| halfUlp | 7447 | 1 | — | 0120-giac-3.js |
| keptValue | 7455 | 7 | — | 0120-giac-3.js |
| applyUnc | 7464 | 1 | — | 0120-giac-3.js |
| settlePM | 7469 | 1 | — | 0120-giac-3.js |
| settleUnc | 7474 | 22 | — | 0120-giac-3.js |
| pmRight | 7513 | 1 | — | 0120-giac-3.js |
| lossKind | 7514 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7529 | 1 | — | 0120-giac-3.js |
| lossFound | 7533 | 18 | — | 0120-giac-3.js |
| settleLoss | 7553 | 35 | — | 0120-giac-3.js |
| lossPreview | 7590 | 6 | — | 0120-giac-3.js |
| decParts | 7598 | 1 | — | 0120-giac-3.js |
| sigDigits | 7600 | 1 | — | 0120-giac-3.js |
| roundSig | 7602 | 1 | — | 0120-giac-3.js |
| decAgree | 7604 | 1 | — | 0120-giac-3.js |
| curPrecision | 7606 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7610 | 1 | — | 0120-giac-3.js |
| ansBack | 7626 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7644 | 1 | — | 0120-giac-3.js |
| bigGet | 7650 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7653 | 1 | — | 0120-giac-3.js |
| bigTried | 7654 | 1 | — | 0120-giac-3.js |
| hpGet | 7655 | 1 | — | 0120-giac-3.js |
| selUnc | 7659 | 5 | — | 0120-giac-3.js |
| lineUsable | 7665 | 1 | — | 0120-giac-3.js |
| refApprox | 7667 | 6 | — | 0120-giac-3.js |
| refineRefs | 7677 | 36 | — | 0120-giac-3.js |
| askExact | 7719 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7727 | 10 | — | 0120-giac-3.js |
| knowSure | 7739 | 26 | — | 0120-giac-3.js |
| sureRefs | 7766 | 1 | — | 0120-giac-3.js |
| lineAgain | 7772 | 1 | — | 0120-giac-3.js |
| ungrouped | 7773 | 1 | — | 0120-giac-3.js |
| bigExact | 7774 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7815 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7827 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7833 | 4 | — | 0120-giac-3.js |
| insertResult | 7838 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7876 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7885 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7887 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7893 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7894 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7902 | 1 | — | 0120-giac-3.js |
| renderHistory | 7910 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7949 | 4 | — | 0120-giac-3.js |
| drawOlder | 7953 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7968 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7972 | 12 | — | 0120-giac-3.js |
| historyItem | 7985 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8048 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8074 | 16 | — | 0120-giac-3.js |
| oneItems | 8096 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8097 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8098 | 11 | — | 0120-giac-3.js |
| oneLines | 8109 | 14 | — | 0120-giac-3.js |
| edgeFade | 8125 | 6 | — | 0120-giac-3.js |
| fadeSel | 8135 | 1 | — | 0120-giac-3.js |
| fadesIn | 8136 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8149 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8158 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8184 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8235 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8236 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8244 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8278 | 93 | — | 0120-giac-3.js |
| functionOfX | 8374 | 8 | — | 0120-giac-3.js |
| outerParens | 8383 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8402 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8461 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8471 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8481 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8494 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8498 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8510 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8512 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8525 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8528 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8548 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8554 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8555 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8562 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8592 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8593 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8597 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8615 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8733 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8780 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8966 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9028 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9060 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9081 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10195 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10209 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10212 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10218 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10219 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10236 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10240 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10241 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10253 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10263 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10325 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10365 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10494 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10536 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10543 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10544 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10556 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10557 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10558 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10559 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10565 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10591 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10599 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10665 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10707 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10716 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10725 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10734 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10744 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10758 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10774 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10779 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10791 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10792 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10794 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10797 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10803 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10816 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10817 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10819 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10826 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10844 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10855 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10860 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10874 | 12 | — | 0150-a-line-of-the.js |
| memValue | 10890 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10904 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10905 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10954 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10956 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10999 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11017 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11025 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11046 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11047 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11060 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11076 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11110 | 11 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11126 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11131 | 154 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11286 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11295 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11313 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11322 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11343 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11349 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11370 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11376 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11386 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11401 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11433 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11438 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11477 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11506 | 17 | — | 0150-a-line-of-the.js |
| panel | 11525 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11570 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11643 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11651 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11672 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11677 | 14 | — | 0160-examples.js |
| runStarter | 11691 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11701 | 1 | — | 0160-examples.js |
| useExample | 11843 | 5 | — | 0160-examples.js |
| openExamples | 11848 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11882 | 32 | — | 0170-catalogs.js |
| addRegionCurrency | 11920 | 7 | — | 0170-catalogs.js |
| catName | 11964 | 1 | — | 0170-catalogs.js |
| openCatalog | 12083 | 73 | — | 0170-catalogs.js |
| catalogRow | 12156 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12190 | 11 | — | 0170-catalogs.js |
| useItem | 12201 | 5 | — | 0170-catalogs.js |
| unitText | 12243 | 5 | — | 0170-catalogs.js |
| loadSugData | 12248 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12255 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12283 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12299 | 15 | — | 0170-catalogs.js |
| unitsIn | 12316 | 14 | — | 0170-catalogs.js |
| unitNote | 12330 | 1 | — | 0170-catalogs.js |
| conversionChips | 12365 | 13 | — | 0170-catalogs.js |
| nameChips | 12380 | 40 | — | 0170-catalogs.js |
| unitCategory | 12421 | 4 | — | 0170-catalogs.js |
| showSuggest | 12425 | 11 | — | 0170-catalogs.js |
| applySuggest | 12437 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12458 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12500 | 62 | — | 0170-catalogs.js |
| argContext | 12567 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12585 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12621 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12649 | 1 | — | 0180-plot.js |
| topParts | 12651 | 12 | — | 0180-plot.js |
| topEquals | 12664 | 9 | — | 0180-plot.js |
| polarText | 12674 | 1 | — | 0180-plot.js |
| lineItems | 12676 | 28 | — | 0180-plot.js |
| equal2dKey | 12708 | 1 | — | 0180-plot.js |
| equal2dFor | 12709 | 9 | — | 0180-plot.js |
| plotItems | 12718 | 7 | — | 0180-plot.js |
| itemDefines | 12728 | 1 | — | 0180-plot.js |
| boxKind | 12743 | 1 | — | 0180-plot.js |
| tRange | 12745 | 1 | — | 0180-plot.js |
| sampleCurve | 12747 | 27 | — | 0180-plot.js |
| marchCells | 12776 | 48 | — | 0180-plot.js |
| gridAxis | 12824 | 1 | — | 0180-plot.js |
| computeImplicit | 12826 | 50 | — | 0180-plot.js |
| implicitWindow | 12877 | 8 | — | 0180-plot.js |
| shownExpr | 12888 | 1 | — | 0180-plot.js |
| setItems | 12889 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12929 | 1 | — | 0190-sliders.js |
| sliderLetters | 12931 | 10 | — | 0190-sliders.js |
| withSliders | 12942 | 8 | — | 0190-sliders.js |
| sliderOf | 12953 | 9 | — | 0190-sliders.js |
| sliderSet | 12962 | 5 | — | 0190-sliders.js |
| sliderValues | 12967 | 5 | — | 0190-sliders.js |
| sliderShown | 12972 | 1 | — | 0190-sliders.js |
| sliderBox | 12975 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13103 | 22 | — | 0190-sliders.js |
| sliderGif | 13127 | 39 | — | 0190-sliders.js |
| frameWithBand | 13167 | 12 | — | 0190-sliders.js |
| closedCurve | 13181 | 6 | — | 0190-sliders.js |
| selfCrossings | 13193 | 35 | — | 0190-sliders.js |
| crossesItself | 13228 | 38 | — | 0190-sliders.js |
| overlapShare | 13269 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13305 | 1 | — | 0190-sliders.js |
| curveValue | 13306 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13322 | 23 | — | 0190-sliders.js |
| computeCurves | 13345 | 12 | — | 0190-sliders.js |
| curvesBox | 13358 | 8 | — | 0190-sliders.js |
| drawCurves | 13366 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13386 | 10 | — | 0190-sliders.js |
| openPlot | 13396 | 207 | — | 0190-sliders.js |
| openPlotWith | 13611 | 30 | — | 0190-sliders.js |
| askEngine | 13646 | 4 | — | 0190-sliders.js |
| askNumber | 13655 | 4 | — | 0190-sliders.js |
| askText | 13661 | 1 | — | 0190-sliders.js |
| withoutC | 13665 | 8 | — | 0190-sliders.js |
| applyPending | 13674 | 45 | — | 0190-sliders.js |
| compute | 13719 | 98 | — | 0190-sliders.js |
| autoView | 13817 | 50 | — | 0190-sliders.js |
| ctlRoom | 13868 | 4 | — | 0190-sliders.js |
| withoutRoom | 13873 | 5 | — | 0190-sliders.js |
| gifRoom | 13879 | 5 | — | 0190-sliders.js |
| niceStep | 13884 | 6 | — | 0190-sliders.js |
| engineNum | 13892 | 3 | — | 0190-sliders.js |
| fmt | 13896 | 7 | — | 0190-sliders.js |
| gridValues | 13905 | 8 | — | 0190-sliders.js |
| viewOk | 13914 | 4 | — | 0190-sliders.js |
| draw | 13918 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14029 | 27 | — | 0190-sliders.js |
| shortValue | 14058 | 10 | — | 0190-sliders.js |
| zoom | 14068 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14099 | 134 | — | 0190-sliders.js |
| showPoint | 14233 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14259 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14307 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14308 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14313 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14329 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14333 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14334 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14349 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14378 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14388 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14409 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14468 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14472 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14483 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14494 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14504 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14530 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14546 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14567 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14581 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14600 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14618 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14620 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14633 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14660 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14662 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14667 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14688 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14690 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14710 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14733 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14739 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14746 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14765 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14796 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14808 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14821 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14823 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14828 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14834 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14835 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14837 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14838 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14845 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14856 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14884 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14952 | 62 | — | 0230-area.js |
| syncAreaBox | 15015 | 8 | — | 0230-area.js |
| setAreaOpen | 15025 | 11 | — | 0230-area.js |
| revToggled | 15038 | 11 | — | 0230-area.js |
| revFailed | 15057 | 6 | — | 0230-area.js |
| revLit | 15063 | 1 | — | 0230-area.js |
| revTo3d | 15064 | 25 | — | 0230-area.js |
| revHint | 15091 | 13 | — | 0230-area.js |
| revReady | 15106 | 7 | — | 0230-area.js |
| buildShapes | 15117 | 27 | — | 0230-area.js |
| buildShapes2d | 15144 | 1 | — | 0230-area.js |
| drawShape2d | 15147 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15159 | 23 | — | 0230-area.js |
| areaG | 15182 | 1 | — | 0230-area.js |
| areaTyped | 15186 | 1 | — | 0230-area.js |
| areaPairChanged | 15187 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15259 | 16 | — | 0230-area.js |
| findCrossings | 15279 | 35 | — | 0230-area.js |
| crossingsOver | 15317 | 12 | — | 0230-area.js |
| niceNumber | 15331 | 14 | — | 0230-area.js |
| short | 15345 | 1 | — | 0230-area.js |
| numberPart | 15347 | 4 | — | 0230-area.js |
| splitRoots | 15352 | 8 | — | 0230-area.js |
| computeArea | 15363 | 11 | — | 0230-area.js |
| areaNotDrawn | 15375 | 10 | — | 0230-area.js |
| areaKey | 15386 | 4 | — | 0230-area.js |
| showAreaMode | 15390 | 7 | — | 0230-area.js |
| setAreaMode | 15397 | 11 | — | 0230-area.js |
| revealArea | 15409 | 9 | — | 0230-area.js |
| computeAreaOnly | 15419 | 75 | — | 0230-area.js |
| seriesY | 15496 | 11 | — | 0230-area.js |
| drawArea | 15507 | 88 | — | 0230-area.js |
| fmtK | 15596 | 5 | — | 0230-area.js |
| revState | 15602 | 4 | — | 0230-area.js |
| revUndoable | 15606 | 12 | — | 0230-area.js |
| revRestore | 15618 | 7 | — | 0230-area.js |
| revOpen | 15626 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15645 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15646 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15648 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15653 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15665 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15668 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15683 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15717 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15724 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15732 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15753 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15763 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15767 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15822 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15824 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15962 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15989 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16072 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16218 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16250 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16263 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16279 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16280 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16282 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16294 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16307 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16314 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16318 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16329 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16535 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16552 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16717 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16735 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16738 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16762 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16782 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16789 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16814 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16827 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16893 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17006 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17041 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17054 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17084 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17106 | 1 | — | 0260-volume.js |
| shapeTo3d | 17108 | 7 | — | 0260-volume.js |
| buildVolume3d | 17115 | 143 | — | 0260-volume.js |
| volumeAuto | 17260 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17272 | 6 | — | 0260-volume.js |
| drawSphere | 17280 | 26 | — | 0260-volume.js |
| clearVolume | 17307 | 8 | — | 0260-volume.js |
| setVolumeShade | 17317 | 15 | — | 0260-volume.js |
| solidNow | 17340 | 7 | — | 0260-volume.js |
| showSolidValues | 17347 | 17 | — | 0260-volume.js |
| solidRefresh | 17365 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17370 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17377 | 30 | — | 0260-volume.js |
| volumeSetup | 17408 | 10 | — | 0260-volume.js |
| realRegion | 17428 | 10 | — | 0260-volume.js |
| findRealRegion | 17438 | 58 | — | 0260-volume.js |
| signChanges | 17497 | 9 | — | 0260-volume.js |
| polar | 17506 | 1 | — | 0260-volume.js |
| regionExpr | 17509 | 6 | — | 0260-volume.js |
| regionNumeric | 17517 | 10 | — | 0260-volume.js |
| regionDigits | 17528 | 1 | — | 0260-volume.js |
| regionExact | 17534 | 1 | — | 0260-volume.js |
| regionIntegral | 17537 | 9 | — | 0260-volume.js |
| aboutValue | 17547 | 1 | — | 0260-volume.js |
| computeVolume | 17550 | 32 | — | 0260-volume.js |
| encOffer | 17585 | 9 | — | 0260-volume.js |
| computeSurface | 17596 | 64 | — | 0260-volume.js |
| encD | 17683 | 1 | — | 0260-volume.js |
| encGrid | 17685 | 5 | — | 0260-volume.js |
| encParts | 17691 | 22 | — | 0260-volume.js |
| encEdge | 17715 | 14 | — | 0260-volume.js |
| nearSimples | 17730 | 12 | — | 0260-volume.js |
| nearSimple | 17742 | 1 | — | 0260-volume.js |
| shiftSq | 17744 | 1 | — | 0260-volume.js |
| encValues | 17746 | 1 | — | 0260-volume.js |
| encRound | 17748 | 39 | — | 0260-volume.js |
| encRect | 17789 | 33 | — | 0260-volume.js |
| encSum | 17824 | 28 | — | 0260-volume.js |
| encNumeric | 17854 | 6 | — | 0260-volume.js |
| encText | 17861 | 12 | — | 0260-volume.js |
| encExpr | 17875 | 13 | — | 0260-volume.js |
| encIntegral | 17890 | 20 | — | 0260-volume.js |
| encRegion | 17913 | 34 | — | 0260-volume.js |
| computeEnclosed | 17948 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18038 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18039 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18052 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18064 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18085 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18087 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18187 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18260 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18277 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18277 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18279 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18286 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18301 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18309 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18315 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18349 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18359 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18371 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18455 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18461 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18470 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18542 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18544 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18553 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18578 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18609 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18675 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18695 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18708 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18719 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18720 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18726 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18776 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18777 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18783 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18807 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18816 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18847 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18854 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18857 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18864 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18882 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18886 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18910 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18917 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18922 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18923 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19107 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19120 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19170 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19178 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19194 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19228 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19246 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19247 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19254 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19260 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19272 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19277 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19292 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19311 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19332 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19382 | 10 | — | 0290-3d-plot-1.js |
| labText | 19393 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19396 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19397 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19408 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19423 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19428 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19447 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19462 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19491 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19493 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19495 | 1 | — | 0290-3d-plot-1.js |
| digits | 19497 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19507 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19511 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19518 | 29 | — | 0290-3d-plot-1.js |
| digText | 19548 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19557 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19559 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19561 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19565 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19577 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19657 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19666 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19682 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19689 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19862 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19889 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19918 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19939 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19951 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19964 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19977 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20035 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20038 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20067 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20145 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20176 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20217 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20262 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20269 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20275 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20284 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20289 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20295 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20296 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20297 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20301 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20302 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20303 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20311 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20363 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20387 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20444 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20474 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20505 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20529 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20536 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20591 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20598 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20809 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20828 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20871 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20874 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20875 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20877 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20881 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20887 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21002 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21051 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21071 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21206 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21219 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21276 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21397 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21562 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21605 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21805 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21826 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21828 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21839 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21858 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21889 | 1 | — | 0310-3d-plot-3.js |
| pp | 21891 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21894 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21901 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21911 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21918 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21956 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21996 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22004 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22011 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22041 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22043 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22050 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22067 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22081 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22156 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22271 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22341 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22370 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22423 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22448 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22507 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22519 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22771 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22775 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23558 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23571 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23592 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23623 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23846 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23862 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23868 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23880 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23893 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23926 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23940 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23960 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23983 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24007 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24028 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24043 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24063 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24089 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24099 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24123 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24136 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24162 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24699 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24705 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24707 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24726 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24784 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24788 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24794 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24802 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24814 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25024 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25025 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25026 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25052 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25059 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25071 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25080 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25100 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25123 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25129 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25133 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25152 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25190 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25234 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25268 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25270 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25271 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25277 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25279 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25291 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25304 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25316 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25327 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25346 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25359 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25381 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25388 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25400 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25405 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25450 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25478 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25493 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25530 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25598 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25818 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25843 | 14 | — | 0380-user-definitions.js |
| noteNames | 25858 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25877 | 8 | — | 0380-user-definitions.js |
| noArgument | 25886 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25887 | 27 | — | 0380-user-definitions.js |
| renameDef | 25918 | 9 | — | 0380-user-definitions.js |
| defsNow | 25928 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25934 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25950 | 1 | — | 0380-user-definitions.js |
| openDefs | 25951 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26095 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26103 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26122 | 9 | — | 0390-exchange-rates.js |
| openRates | 26131 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26165 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26175 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26176 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26185 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26196 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26206 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26250 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26271 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26283 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26296 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26309 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26310 | 28 | — | 0400-history-search-selection.js |
| selKey | 26343 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26344 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26368 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26393 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26401 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26430 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26438 | 12 | — | 0400-history-search-selection.js |
| selMore | 26450 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26523 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26528 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26540 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26541 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26557 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26566 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26591 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26616 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26630 | 7 | — | 0410-memory-keys.js |
| showMemory | 26637 | 9 | — | 0410-memory-keys.js |
| memOp | 26652 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26669 | 3 | — | 0410-memory-keys.js |
| memAdd | 26672 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26731 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26736 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26753 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26763 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26769 | 5 | — | 0420-what-is-new.js |
| closeNews | 26776 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26777 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26828 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26851 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26852 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26855 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26866 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26868 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26897 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26907 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26912 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26921 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26971 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26973 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26989 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26998 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27007 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27025 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27047 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27065 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27074 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27091 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27094 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27100 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27109 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27119 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27130 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27154 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27175 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27176 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27190 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27196 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27202 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27217 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27321 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27328 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27356 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27362 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27371 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27378 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27385 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27387 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27393 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27398 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27403 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27404 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27405 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27414 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27419 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27430 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27437 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27461 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27464 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27481 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27512 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27519 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27522 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27525 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27529 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27540 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27559 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27778 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27796 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27798 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27806 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27809 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27818 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27825 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27832 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27860 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27861 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27865 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27877 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27891 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27953 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27986 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28074 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28087 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28120 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28184 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28186 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28224 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28247 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28250 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28255 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28277 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28336 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28346 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28356 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28454 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28528 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28577 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28651 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28691 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28697 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28755 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28762 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28764 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28784 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28785 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28786 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28791 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28792 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28838 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28853 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28857 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28863 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28869 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28915 | 1 | — | 0450-conversion.js |
| fuelFrom | 28916 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28919 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28938 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28940 | 5 | — | 0460-statistics-1.js |
| statNum | 28946 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28961 | 5 | — | 0460-statistics-1.js |
| statVal | 28970 | 4 | — | 0460-statistics-1.js |
| statPlain | 28982 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28993 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29005 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29017 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29030 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29037 | 4 | — | 0460-statistics-1.js |
| statMedian | 29047 | 1 | — | 0460-statistics-1.js |
| statSum | 29051 | 5 | — | 0460-statistics-1.js |
| statOne | 29057 | 17 | — | 0460-statistics-1.js |
| allSame | 29077 | 1 | — | 0460-statistics-1.js |
| statLine | 29080 | 17 | — | 0460-statistics-1.js |
| statR2 | 29099 | 10 | — | 0460-statistics-1.js |
| statModels | 29110 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29229 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29242 | 21 | — | 0460-statistics-1.js |
| slipKey | 29291 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29293 | 155 | — | 0460-statistics-1.js |
| importDecode | 29463 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29480 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29501 | 7 | — | 0460-statistics-1.js |
| importParse | 29509 | 33 | — | 0460-statistics-1.js |
| importFailText | 29542 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29553 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29568 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29643 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29667 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29673 | 2 | — | 0460-statistics-1.js |
| noteWord | 29677 | 1 | — | 0460-statistics-1.js |
| noteUses | 29679 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29693 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30367 | 9 | — | 0460-statistics-1.js |
| DISTS | 30377 | 7 | — | 0460-statistics-1.js |
| distCheck | 30386 | 7 | — | 0460-statistics-1.js |
| distPdf | 30394 | 14 | — | 0460-statistics-1.js |
| distMoments | 30429 | 7 | — | 0470-statistics-2.js |
| distRange | 30436 | 8 | — | 0470-statistics-2.js |
| distExpr | 30450 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30467 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30510 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30538 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30554 | 8 | — | 0470-statistics-2.js |
| tickNum | 30562 | 1 | — | 0470-statistics-2.js |
| binStep | 30566 | 10 | — | 0470-statistics-2.js |
| statPoly | 30577 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30598 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30600 | 1 | — | 0470-statistics-2.js |
| statsNow | 30606 | 1 | — | 0470-statistics-2.js |
| statsWith | 30613 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30625 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30648 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30662 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31400 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31787 | 1 | — | 0480-tools-1.js |
| toolMatches | 31788 | 6 | — | 0480-tools-1.js |
| toolTexts | 31799 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31812 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31821 | 4 | — | 0480-tools-1.js |
| toolMoment | 31830 | 1 | — | 0480-tools-1.js |
| toolCopy | 31831 | 1 | — | 0480-tools-1.js |
| toolKeep | 31832 | 1 | — | 0480-tools-1.js |
| toolMemo | 31834 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31835 | 1 | — | 0480-tools-1.js |
| itApi | 31836 | 8 | — | 0480-tools-1.js |
| loadCAD | 31845 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31851 | 4 | — | 0480-tools-1.js |
| cadApi | 31855 | 12 | — | 0480-tools-1.js |
| openCAD | 31867 | 4 | — | 0480-tools-1.js |
| pickCad | 31873 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31898 | 8 | — | 0480-tools-1.js |
| cadArrived | 31906 | 26 | — | 0480-tools-1.js |
| loadAR | 31933 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31936 | 4 | — | 0480-tools-1.js |
| arApi | 31942 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31949 | 3 | — | 0480-tools-1.js |
| loadTech | 31955 | 4 | — | 0480-tools-1.js |
| jsonOf | 31959 | 1 | — | 0480-tools-1.js |
| techApi | 31960 | 23 | — | 0480-tools-1.js |
| openTech | 31983 | 3 | — | 0480-tools-1.js |
| addToolLine | 31988 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32002 | 1 | — | 0480-tools-1.js |
| itKindOf | 32007 | 15 | — | 0480-tools-1.js |
| itWork | 32022 | 4 | — | 0480-tools-1.js |
| itPreview | 32027 | 8 | — | 0480-tools-1.js |
| itCommit | 32036 | 8 | — | 0480-tools-1.js |
| updateItBand | 32047 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32063 | 3 | — | 0480-tools-1.js |
| useTool | 32066 | 11 | — | 0480-tools-1.js |
| toolRow | 32077 | 5 | — | 0480-tools-1.js |
| openTools | 32082 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32148 | 2 | — | 0480-tools-1.js |
| PV | 32151 | 23 | — | 0480-tools-1.js |
| PHYS | 32176 | 144 | — | 0480-tools-1.js |
| sigDigits | 32321 | 8 | — | 0480-tools-1.js |
| sigRound | 32331 | 13 | — | 0480-tools-1.js |
| unitShow | 32345 | 1 | — | 0480-tools-1.js |
| supNum | 32346 | 1 | — | 0480-tools-1.js |
| unitDim | 32349 | 8 | — | 0480-tools-1.js |
| ownPut | 32359 | 7 | — | 0480-tools-1.js |
| closedExpr | 32369 | 1 | — | 0480-tools-1.js |
| physValue | 32370 | 15 | — | 0480-tools-1.js |
| physParse | 32386 | 6 | — | 0480-tools-1.js |
| physSolve | 32393 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32434 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32631 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32632 | 1 | — | 0480-tools-1.js |
| prRng | 32635 | 5 | — | 0480-tools-1.js |
| prGcd | 32640 | 1 | — | 0480-tools-1.js |
| prQ | 32641 | 1 | — | 0480-tools-1.js |
| prQtext | 32642 | 1 | — | 0480-tools-1.js |
| prPoly | 32645 | 9 | — | 0480-tools-1.js |
| prMake | 32655 | 75 | — | 0480-tools-1.js |
| prSteps | 32731 | 1 | — | 0480-tools-1.js |
| prAsk | 32732 | 6 | — | 0480-tools-1.js |
| prAnswer | 32739 | 8 | — | 0480-tools-1.js |
| prParts | 32748 | 7 | — | 0480-tools-1.js |
| prJudge | 32756 | 23 | — | 0480-tools-1.js |
| prHint | 32780 | 11 | — | 0480-tools-1.js |
| prRedo | 32791 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32792 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32793 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32797 | 2 | — | 0480-tools-1.js |
| prIsIT | 32799 | 1 | — | 0480-tools-1.js |
| prSub | 32800 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32801 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32802 | 76 | — | 0480-tools-1.js |
| prAskIT | 32878 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32904 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32916 | 18 | — | 0480-tools-1.js |
| prHintIT | 32935 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32963 | 32 | — | 0480-tools-1.js |
| itGoName | 33111 | 6 | — | 0490-tools-2.js |
| itGo | 33117 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33122 | 23 | — | 0490-tools-2.js |
| openITIndex | 33145 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33159 | 13 | — | 0490-tools-2.js |
| prPrint | 33172 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33182 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33292 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33376 | 1 | — | 0490-tools-2.js |
| cardOf | 33385 | 1 | — | 0490-tools-2.js |
| levelName | 33386 | 1 | — | 0490-tools-2.js |
| openLearn | 33387 | 30 | — | 0490-tools-2.js |
| cardGraph | 33418 | 34 | — | 0490-tools-2.js |
| cardExample | 33456 | 18 | — | 0490-tools-2.js |
| cardSection | 33474 | 1 | — | 0490-tools-2.js |
| symLearned | 33491 | 1 | — | 0490-tools-2.js |
| symDictInto | 33492 | 26 | — | 0490-tools-2.js |
| symExample | 33522 | 7 | — | 0490-tools-2.js |
| symSlider | 33530 | 25 | — | 0490-tools-2.js |
| openSymCard | 33556 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33583 | 33 | — | 0490-tools-2.js |
| openCard | 33617 | 34 | — | 0490-tools-2.js |
| autoArgs | 33652 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33662 | 27 | — | 0490-tools-2.js |
| keyWhere | 33693 | 8 | — | 0490-tools-2.js |
| howShown | 33701 | 1 | — | 0490-tools-2.js |
| howGo | 33702 | 1 | — | 0490-tools-2.js |
| howRow | 33703 | 9 | — | 0490-tools-2.js |
| cardForLine | 33713 | 24 | — | 0490-tools-2.js |
| cardKeys | 33738 | 1 | — | 0490-tools-2.js |
| cardHow | 33743 | 7 | — | 0490-tools-2.js |
| lsE | 33751 | 1 | — | 0490-tools-2.js |
| lsS | 33752 | 1 | — | 0490-tools-2.js |
| ownText | 33754 | 1 | — | 0490-tools-2.js |
| lessonFill | 33765 | 10 | — | 0490-tools-2.js |
| prHow | 33777 | 1 | — | 0490-tools-2.js |
| unitSheet | 33780 | 10 | — | 0490-tools-2.js |
| newestLine | 33793 | 1 | — | 0490-tools-2.js |
| openToolId | 33794 | 1 | — | 0490-tools-2.js |
| open3dTry | 33795 | 7 | — | 0490-tools-2.js |
| needLine | 33802 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33803 | 36 | — | 0490-tools-2.js |
| openAppCard | 33839 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33858 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33863 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33871 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33883 | 8 | — | 0500-lists.js |
| openLists | 33891 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33901 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33968 | 2 | — | 0510-result-actions.js |
| copyActs | 33970 | 1 | — | 0510-result-actions.js |
| valueSheet | 33971 | 6 | — | 0510-result-actions.js |
| resultSheet | 33985 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33998 | 7 | — | 0510-result-actions.js |
| keepResult | 34012 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34185 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34390 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34427 | 11 | — | 0520-settings.js |
| fitBar | 34444 | 8 | — | 0520-settings.js |
| fitEntry | 34462 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34478 | 10 | — | 0520-settings.js |
| precisionSheet | 34489 | 14 | — | 0520-settings.js |
| cycle | 34503 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34529 | 5 | — | 0530-about.js |
| shareApp | 34535 | 6 | — | 0530-about.js |
| sendFeedback | 34543 | 9 | — | 0530-about.js |
| openAbout | 34552 | 51 | — | 0530-about.js |
| loadLicenses | 34604 | 10 | — | 0530-about.js |
| openLicenses | 34614 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34644 | 1 | — | 0540-pro.js |
| proPrompt | 34650 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34687 | 5 | — | 0540-pro.js |
| openTerms | 34695 | 1 | — | 0540-pro.js |
| cautionLine | 34701 | 4 | — | 0540-pro.js |
| joinSentences | 34706 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34711 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34723 | 1 | — | 0540-pro.js |
| PRO_LINE | 34725 | 24 | — | 0540-pro.js |
| PRO_INFO | 34750 | 32 | — | 0540-pro.js |
| proFeatures | 34786 | 7 | — | 0540-pro.js |
| proIco | 34816 | 6 | — | 0540-pro.js |
| freeFeatures | 34823 | 6 | — | 0540-pro.js |
| openPro | 34829 | 7 | — | 0540-pro.js |
| proStrip | 34840 | 18 | — | 0540-pro.js |
| fillPro | 34858 | 78 | — | 0540-pro.js |
| buyPro | 34936 | 4 | — | 0540-pro.js |
| restorePro | 34940 | 5 | — | 0540-pro.js |
| proChanged | 34946 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34962 | 30 | — | 0550-export.js |
| plainNumber | 34997 | 4 | — | 0550-export.js |
| clearHistImport | 35009 | 4 | histImport | 0550-export.js |
| importHistory | 35013 | 6 | histImport | 0550-export.js |
| csvContext | 35034 | 6 | — | 0550-export.js |
| readContext | 35040 | 13 | — | 0550-export.js |
| mapSnapshot | 35053 | 1 | — | 0550-export.js |
| fitFormOk | 35058 | 1 | — | 0550-export.js |
| histArith | 35059 | 1 | — | 0550-export.js |
| histValueOk | 35060 | 1 | — | 0550-export.js |
| saysExact | 35063 | 1 | — | 0550-export.js |
| keptValueOk | 35064 | 1 | — | 0550-export.js |
| histDec | 35072 | 1 | — | 0550-export.js |
| histKindCell | 35080 | 1 | — | 0550-export.js |
| histValueCell | 35087 | 1 | — | 0550-export.js |
| histSolFits | 35090 | 9 | — | 0550-export.js |
| histValueFits | 35102 | 21 | — | 0550-export.js |
| histToolFromFile | 35127 | 15 | — | 0550-export.js |
| exprForm | 35146 | 1 | — | 0550-export.js |
| histKeyExpr | 35147 | 1 | — | 0550-export.js |
| histFromComma | 35149 | 7 | — | 0550-export.js |
| histFromFile | 35160 | 6 | — | 0550-export.js |
| histExprFromFile | 35169 | 4 | — | 0550-export.js |
| histMinute | 35175 | 1 | — | 0550-export.js |
| histFileSame | 35188 | 23 | — | 0550-export.js |
| histAnswerKey | 35214 | 6 | — | 0550-export.js |
| histSameLine | 35223 | 2 | — | 0550-export.js |
| renumberRead | 35229 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35244 | 6 | — | 0550-export.js |
| parseHistoryFile | 35251 | 91 | — | 0550-export.js |
| histCsvKey | 35367 | 1 | — | 0550-export.js |
| readHistoryFile | 35376 | 85 | histPinned | 0550-export.js |
| historyFileText | 35465 | 1 | — | 0550-export.js |
| exportHistory | 35468 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35499 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35504 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35512 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35522 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35528 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35537 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35555 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35585 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35608 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35615 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35650 | 7 | — | 0570-back-pause.js |
| resetKeys | 35661 | 5 | — | 0570-back-pause.js |
| resetSheet | 35666 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35691 | 12 | — | 0570-back-pause.js |
| undoReady | 35705 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35709 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35711 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35714 | 7 | — | 0570-back-pause.js |
| resetAll | 35721 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35751 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35760 | 23 | — | 0570-back-pause.js |
| defsOf | 35783 | 1 | — | 0570-back-pause.js |
| namesGone | 35785 | 10 | — | 0570-back-pause.js |
| putBackLater | 35798 | 7 | — | 0570-back-pause.js |
| lostSheet | 35807 | 10 | — | 0570-back-pause.js |
| resetUndo | 35817 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35878 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35887 | 4 | — | 0570-back-pause.js |
| plainObj | 35891 | 1 | — | 0570-back-pause.js |
| keptInner | 35893 | 1 | — | 0570-back-pause.js |
| nameOk | 35895 | 1 | — | 0570-back-pause.js |
| textOk | 35896 | 1 | — | 0570-back-pause.js |
| defVarOk | 35897 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35898 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35901 | 2 | — | 0570-back-pause.js |
| backupValue | 35904 | 57 | — | 0570-back-pause.js |
| backupCheck | 35964 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36013 | 4 | — | 0570-back-pause.js |
| utf8Size | 36038 | 10 | — | 0570-back-pause.js |
| megabytes | 36048 | 1 | — | 0570-back-pause.js |
| groupedInt | 36049 | 1 | — | 0570-back-pause.js |
| backupOver | 36051 | 35 | — | 0570-back-pause.js |
| backupData | 36087 | 24 | — | 0570-back-pause.js |
| backupExport | 36111 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36148 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36162 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36180 | 13 | — | 0570-back-pause.js |
| backupArrived | 36194 | 7 | — | 0570-back-pause.js |
| backupSheet | 36202 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36232 | 1 | — | 0570-back-pause.js |
| defineEach | 36234 | 12 | — | 0570-back-pause.js |
| backupApply | 36246 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36297 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36298 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36331 | 3 | — | 0580-boot.js |
| activeSkin | 36334 | 1 | — | 0580-boot.js |
| skinFace | 36336 | 6 | — | 0580-boot.js |
| openSettingAt | 36343 | 8 | — | 0580-boot.js |
| openThemes | 36352 | 5 | — | 0580-boot.js |
| closeSkinTip | 36362 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36363 | 21 | skinTip | 0580-boot.js |
| tellBars | 36387 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36397 | 7 | — | 0580-boot.js |
| addKeyHint | 36405 | 4 | — | 0580-boot.js |
| syncKeyHints | 36409 | 6 | — | 0580-boot.js |
| fitKeyHints | 36417 | 13 | — | 0580-boot.js |
| applyTheme | 36431 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36462 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36486 | 20 | — | 0580-boot.js |
| chooseLanguage | 36509 | 5 | — | 0580-boot.js |
| langAutoLabel | 36515 | 5 | — | 0580-boot.js |
| langAutoNote | 36520 | 1 | — | 0580-boot.js |
| setLanguage | 36521 | 25 | — | 0580-boot.js |
| boot | 36570 | 28 | — | 0580-boot.js |
| startupMark | 36603 | 8 | — | 0580-boot.js |
| startEngine | 36611 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
